// Vercel serverless function: sends the next few emails waiting in public.voucher_queue (Admin -> Vouchers).
//
//   POST /api/voucher-queue   (header x-queue-secret = app_secrets 'inbound'; checked by the database)
//        Called every minute by pg_cron in Supabase (supabase/voucher_queue.sql), so emails keep going out
//        slowly even when nobody has the admin page open. -> { claimed, sent, retry, failed }
//
// Pace: a few emails per minute, one at a time with a pause between them. Slow and steady keeps mail out of spam
// and under each provider's per-minute limits. Never Resend (its quota is kept for PentestLab).
// Env: SUPABASE_URL / SUPABASE_ANON_KEY, provider keys. Never commit them.

import { renderEmail, renderRegistrationEmail, renderTeamCodeEmail, type EmailVars } from '../shared/emailTemplates.js';
import { rpc, sendDirect, viaOrder, type ProviderId } from '../server/mailer.js';
import crypto from 'node:crypto';

const PER_RUN = 5; // emails per minute in total
const LIMIT = /429|rate.?limit|too many|throttl|slow down|per minute|quota|daily limit|limit reached|exceeded|probation|not allowed to send|credits/i;
/** Minutes until a service may be used again: its own "retry after <time>", or "enabled in N seconds", else an hour. */
function restMinutes(error: string): number {
  const at = Date.parse((/retry after\s+([0-9T:.\-]+Z)/i.exec(error) || [])[1] || '');
  if (Number.isFinite(at)) return Math.min(Math.max(Math.ceil((at - Date.now()) / 60000) + 1, 5), 1440);
  const secs = Number((/enabled in (\d+) seconds/i.exec(error) || [])[1]);
  if (secs > 0) return Math.min(Math.max(Math.ceil(secs / 60) + 1, 5), 1440);
  return 60;
}
const GAP_MS = 1500; // pause between two emails
const RECIPIENT = /(recipient|not valid|malformed|invalid.{0,20}(email|address)|does not exist|bounced|unsubscribed|suppress|blocklist|blacklist)/i;

interface Row { id: number; email: string; name: string; vars: Partial<EmailVars>; shared: Partial<EmailVars>; via: string; attempts: number }

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  // The database checks the secret (app_secrets 'inbound', the same one the mail@ inbound worker uses), like api/outreach.ts.
  const secret = String(req.headers['x-queue-secret'] || '');
  if (secret.length < 16) return res.status(401).json({ error: 'Unauthorized' });

  const anon = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  const auth = `Bearer ${anon}`;
  let rows: Row[] = [];
  try {
    rows = (await rpc<Row[]>(auth, 'voucher_queue_claim', { p_secret: secret, p_limit: PER_RUN })) || [];
  } catch (e) {
    if (/not allowed/i.test(String((e as Error).message))) return res.status(401).json({ error: 'Unauthorized' });
    console.error('voucher queue claim failed', e);
    return res.status(500).json({ error: 'claim failed' });
  }
  const outreach = await sendOutreach(auth, secret);
  const registrations = await sendRegistrations(auth, secret);
  const teamCodes = await sendTeamCodes(auth, secret);
  if (!rows.length) return res.status(200).json({ claimed: 0, outreach, registrations, teamCodes });

  const results: Record<string, unknown>[] = [];
  // Services at their limit (from earlier minutes, and any that hit it now): skipped, the next one in line sends.
  const resting = new Map<string, number>(); // provider -> until (ms)
  try {
    const rests = (await rpc<{ provider: string; until: string }[]>(auth, 'voucher_queue_rests', { p_secret: secret })) || [];
    rests.forEach((r) => resting.set(r.provider, Date.parse(r.until)));
  } catch { /* table missing: no rests known */ }

  for (let i = 0; i < rows.length; i++) {
    const q = rows[i];
    const vars = { ...(q.shared || {}), ...(q.vars || {}) } as EmailVars;
    const mail = renderEmail('team_voucher', vars);
    // The chosen service first, then the next ones; leave out those resting.
    const order: ProviderId[] = viaOrder(q.via, q.id).filter((p) => !resting.has(p));
    if (!order.length) {
      // Every service in line is at its limit: wait until the first one is free again (no try used up).
      const soonest = Math.min(...viaOrder(q.via, q.id).map((p) => resting.get(p) || Date.now() + 3600_000));
      results.push({ id: q.id, hold_minutes: Math.min(Math.max(Math.ceil((soonest - Date.now()) / 60000) + 1, 1), 1440), error: 'every mail service is at its limit' });
      continue;
    }
    const fromName = vars.signer ? `${vars.signer} from CyberHx` : undefined;
    try {
      const r = await sendDirect(order, {
        to: q.email, name: '', subject: mail.subject, html: mail.html, text: mail.text, tracking: false,
        headers: { 'Message-ID': `<${crypto.randomUUID()}@cyberhx.com>` },
      }, fromName, q.via === 'mail' ? 'mail@cyberhx.com' : undefined);
      // A service that said "limit": rest it (saved for the next minutes too) and move on to the next one.
      Object.entries(r.errors).forEach(([pid, e]) => {
        if (!LIMIT.test(e) || resting.has(pid)) return;
        const minutes = restMinutes(e);
        resting.set(pid, Date.now() + minutes * 60000);
        results.push({ rest_provider: pid, minutes, reason: e.slice(0, 280) });
      });
      if (r.ok) {
        results.push({ id: q.id, ok: true, provider: r.provider, subject: mail.subject, text: mail.text, message_id: r.id || null });
      } else {
        const error = Object.entries(r.errors).map(([k, e]) => `${k}: ${e}`).join('; ').slice(0, 480) || 'Could not send.';
        const allLimited = Object.values(r.errors).every((e) => LIMIT.test(e) || e === 'not connected');
        if (allLimited) {
          results.push({ id: q.id, hold_minutes: 30, error });
        } else {
          const recipient = RECIPIENT.test(error);
          results.push({ id: q.id, ok: false, error, retry_minutes: recipient ? 0 : Math.min(10 * 2 ** Math.max(0, q.attempts - 1), 360) });
        }
      }
    } catch (e) {
      results.push({ id: q.id, ok: false, error: e instanceof Error ? e.message.slice(0, 480) : 'failed', retry_minutes: 10 });
    }
    if (i < rows.length - 1) await new Promise((r) => setTimeout(r, GAP_MS));
  }

  try {
    await rpc(auth, 'voucher_queue_done', { p_secret: secret, p_results: results });
  } catch (e) {
    console.error('voucher queue done failed', e);
  }
  return res.status(200).json({
    outreach,
    registrations,
    claimed: rows.length,
    sent: results.filter((r) => r.ok).length,
    held: results.filter((r) => r.hold_minutes).length,
    retry: results.filter((r) => r.ok === false && Number(r.retry_minutes) > 0).length,
    failed: results.filter((r) => r.ok === false && !Number(r.retry_minutes)).length,
  });
}

/* ───────── Outreach pitches (table outreach_queue) ─────────
   Sent exactly like Admin -> Outreach -> Email: from the outreach person's own address (e.g. yashika@cyberhx.com) through
   Mailtrap, CC + reply-to mail@cyberhx.com, own Message-ID so replies land in Outreach. Two a minute at most. */
const MAIN = 'mail@cyberhx.com';
const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function plainToHtml(text: string) {
  const linkify = (s: string) => s.replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g, (u) => `<a href="${u}" style="color:#0a66c2">${u}</a>`);
  const paras = text.split(/\n\s*\n/).map((p) => `<p style="margin:0 0 14px">${linkify(escHtml(p.trim())).replace(/\n/g, '<br>')}</p>`);
  return `<!doctype html><html><body style="margin:0;padding:0"><div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#1d1d1f;max-width:620px;padding:8px 4px">${paras.join('')}</div></body></html>`;
}
interface Pitch { id: number; to_emails: string[]; subject: string; body: string; attempts: number; from_email: string; from_name: string }
async function sendOutreach(auth: string, secret: string) {
  let rows: Pitch[] = [];
  try { rows = (await rpc<Pitch[]>(auth, 'outreach_queue_claim', { p_secret: secret, p_limit: 2 })) || []; }
  catch { return { claimed: 0 }; }
  if (!rows.length) return { claimed: 0 };
  const results: Record<string, unknown>[] = [];
  for (const q of rows) {
    const msgId = `<${crypto.randomUUID()}@cyberhx.com>`;
    try {
      const r = await fetch('https://send.api.mailtrap.io/api/send', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.MAILTRAP_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: { email: q.from_email, name: `${q.from_name} from CyberHx` },
          to: q.to_emails.map((email) => ({ email })),
          ...(q.from_email === MAIN ? {} : { cc: [{ email: MAIN, name: 'CyberHx' }] }),
          reply_to: { email: MAIN, name: 'CyberHx' },
          subject: q.subject, text: q.body, html: plainToHtml(q.body), category: 'outreach', headers: { 'Message-ID': msgId },
        }),
      });
      const d: any = await r.json().catch(() => ({}));
      if (r.ok && d?.success !== false) {
        results.push({ id: q.id, ok: true, message_ids: [msgId, ...((d?.message_ids || []) as unknown[]).map(String)] });
      } else {
        const err = `mailtrap ${r.status}: ${String((d?.errors || []).join('; ') || d?.error || '').slice(0, 300)}`;
        const limited = r.status === 429 || /limit|quota|too many/i.test(err);
        const bad = /recipient|invalid.{0,20}(email|address)/i.test(err);
        results.push({ id: q.id, ok: false, error: err, retry_minutes: bad ? 0 : limited ? 60 : Math.min(10 * 2 ** Math.max(0, q.attempts - 1), 360) });
      }
    } catch (e) {
      results.push({ id: q.id, ok: false, error: e instanceof Error ? e.message.slice(0, 300) : 'failed', retry_minutes: 10 });
    }
    await new Promise((res) => setTimeout(res, GAP_MS));
  }
  try { await rpc(auth, 'outreach_queue_done', { p_secret: secret, p_results: results }); }
  catch (e) { console.error('outreach queue done failed', e); }
  return { claimed: rows.length, sent: results.filter((r) => r.ok).length };
}

/* Registration and team-code mail always comes from ONE address on the main domain, so Gmail and others learn one
   sender (mail that hops between services and n1/n3-style subdomains builds no reputation and lands in spam).
   All four services below sign mail for cyberhx.com itself (DKIM on the root domain), so it passes DMARC; the next
   one only takes over when the one before is not connected or at its limit. */
const EVENT_FROM = 'events@cyberhx.com';
const EVENT_FROM_NAME = 'CyberHx Events';
const EVENT_ORDER: ProviderId[] = ['mailtrap', 'maileroo', 'sender', 'mailjet'];

/* ───────── Registration confirmations (event_registrations.mail_status) ─────────
   One email to each team captain after cyberhx.com/<event>?registrationform, from events@cyberhx.com (above),
   replies to mail@cyberhx.com. */
const REG_EVENTS: Record<string, { title: string; date: string; duration: string; where: string }> = {
  'beyond-the-earth': { title: 'Null Origin: Beyond the Earth', date: 'Qualifier round: Saturday 27 February 2027, 04:30 to 16:30 UTC (10:00 AM to 10:00 PM IST)', duration: '12 hours', where: 'Online, worldwide' },
};
interface RegRow { id: string; event_slug: string; team_name: string; organization: string; captain_name: string; captain_email: string; members: { name: string }[]; referral_code: string; attempts: number }
async function sendRegistrations(auth: string, secret: string) {
  let rows: RegRow[] = [];
  try { rows = (await rpc<RegRow[]>(auth, 'registration_mail_claim', { p_secret: secret, p_limit: 3 })) || []; }
  catch { return { claimed: 0 }; }
  if (!rows.length) return { claimed: 0 };
  const results: Record<string, unknown>[] = [];
  for (const q of rows) {
    const ev = REG_EVENTS[q.event_slug];
    if (!ev) { results.push({ id: q.id, ok: false, error: `no email set up for ${q.event_slug}` }); continue; }
    const mail = renderRegistrationEmail({
      captain: q.captain_name, team: q.team_name, event: ev.title, date: ev.date, duration: ev.duration, where: ev.where,
      players: (q.members || []).map((m) => m.name), organization: q.organization, code: q.referral_code,
      referralUrl: `https://cyberhx.com/${q.event_slug}?registrationform&ref=${encodeURIComponent(q.referral_code)}`,
      eventUrl: `https://cyberhx.com/events/${q.event_slug}`,
    });
    try {
      const r = await sendDirect(EVENT_ORDER, {
        to: q.captain_email, name: q.captain_name, subject: mail.subject, html: mail.html, text: mail.text, tracking: false,
        headers: { 'Message-ID': `<${crypto.randomUUID()}@cyberhx.com>` },
      }, EVENT_FROM_NAME, EVENT_FROM);
      if (r.ok) results.push({ id: q.id, ok: true });
      else {
        const error = Object.entries(r.errors).map(([k, e]) => `${k}: ${e}`).join('; ').slice(0, 480) || 'Could not send.';
        const limited = Object.values(r.errors).every((e) => LIMIT.test(e) || e === 'not connected');
        results.push({ id: q.id, ok: false, error, retry_minutes: RECIPIENT.test(error) ? 0 : limited ? 60 : Math.min(10 * 2 ** Math.max(0, q.attempts - 1), 360) });
      }
    } catch (e) {
      results.push({ id: q.id, ok: false, error: e instanceof Error ? e.message.slice(0, 300) : 'failed', retry_minutes: 10 });
    }
    await new Promise((res) => setTimeout(res, GAP_MS));
  }
  try { await rpc(auth, 'registration_mail_done', { p_secret: secret, p_results: results }); }
  catch (e) { console.error('registration mail done failed', e); }
  return { claimed: rows.length, sent: results.filter((r) => r.ok).length };
}

/* ───────── Team change codes (team_codes): 6-digit code to the captain to remove a teammate ───────── */
interface CodeRow { id: string; event_slug: string; team_name: string; captain_name: string; captain_email: string; member_name: string; code: string; attempts: number }
async function sendTeamCodes(auth: string, secret: string) {
  let rows: CodeRow[] = [];
  try { rows = (await rpc<CodeRow[]>(auth, 'team_code_claim', { p_secret: secret, p_limit: 3 })) || []; }
  catch { return { claimed: 0 }; }
  if (!rows.length) return { claimed: 0 };
  const results: Record<string, unknown>[] = [];
  for (const q of rows) {
    const mail = renderTeamCodeEmail({
      captain: q.captain_name, team: q.team_name, until: q.member_name, code: q.code, // team_code_claim puts the expiry time (IST) in member_name
      event: REG_EVENTS[q.event_slug]?.title || q.event_slug, dashboardUrl: `https://cyberhx.com/${q.event_slug}?registrationform&find=1`,
    });
    try {
      const r = await sendDirect(EVENT_ORDER, {
        to: q.captain_email, name: q.captain_name, subject: mail.subject, html: mail.html, text: mail.text, tracking: false,
        headers: { 'Message-ID': `<${crypto.randomUUID()}@cyberhx.com>` },
      }, EVENT_FROM_NAME, EVENT_FROM);
      results.push(r.ok ? { id: q.id, ok: true } : { id: q.id, ok: false, error: Object.entries(r.errors).map(([k, e]) => `${k}: ${e}`).join('; ').slice(0, 480) || 'Could not send.' });
    } catch (e) {
      results.push({ id: q.id, ok: false, error: e instanceof Error ? e.message.slice(0, 300) : 'failed' });
    }
  }
  try { await rpc(auth, 'team_code_done', { p_secret: secret, p_results: results }); }
  catch (e) { console.error('team code done failed', e); }
  return { claimed: rows.length, sent: results.filter((r) => r.ok).length };
}
