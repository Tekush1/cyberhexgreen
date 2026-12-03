// CyberHx email templates. Used by api/email.ts (to send) and the admin panel (to preview).
// Plain TypeScript with no imports, so it runs the same in the browser and in a Vercel function.

export type TemplateId = 'booking' | 'confirmation' | 'reminder' | 'reschedule' | 'shortlisted' | 'followup' | 'custom' | 'moved' | 'cancelled' | 'team_voucher';

export interface EmailVars {
  /** Recipient's name; empty for group emails ("Hi there"). */
  name?: string;
  /** What the meeting is, e.g. "CyberHx interview". */
  title?: string;
  start?: string | null; // ISO
  end?: string | null; // ISO
  meetLink?: string | null;
  /** Old start time (ISO), for the "meeting moved" email. */
  previousStart?: string | null;
  /** Booking / rescheduling link, used by reschedule and shortlisted. */
  bookingLink?: string;
  /** Optional personal note shown in its own box. */
  note?: string;
  /** Confirmation only: false when Google could not send its calendar invite, so this email is the invite. */
  inviteSent?: boolean;
  /** Custom template only. */
  subject?: string;
  body?: string;
  /** Team voucher only (Admin -> Emails -> Team vouchers). */
  team?: string;
  rank?: number;
  code?: string;
  /** Percent off, 1-100. */
  discount?: number;
  /** What the voucher is for, e.g. "CAPT certification". */
  product?: string;
  /** Event the team placed in, e.g. "Pinaka CTF 2026". */
  event?: string;
  /** Last day the code works (YYYY-MM-DD). */
  expires?: string;
  redeemUrl?: string;
  /** Rank cut-off of the team's tier: 10 for Top 10, 50 for Top 50. */
  tier?: number;
  /** Letter-style email (no design, no button): Gmail files these in Primary instead of Promotions. */
  plain?: boolean;
  /** Person signing a plain email, e.g. "Kushagra". */
  signer?: string;
  /** Prize tier name from the event, e.g. "Winner", "Top 10". */
  tierLabel?: string;
  /** A prize that is not a percentage, e.g. "CAPT voucher + CyberHx hoodie". */
  prize?: string;
  /** How many team members can use the code (0 = keep it to the team). */
  members?: number;
  /** Event colour, #rrggbb. */
  color?: string;
  /** Special discount (not a CTF result): CyberHx Pentest Lab is open worldwide; `team` holds the person's name. */
  special?: boolean;
}

export interface TemplateInfo {
  id: TemplateId;
  label: string;
  hint: string;
  /** Show the booking-link field in the composer. */
  usesBookingLink?: boolean;
  /** Show subject + message fields in the composer. */
  isCustom?: boolean;
  /** Sent automatically by Reschedule / Cancel; not offered in the composer. */
  auto?: boolean;
}

export const TEMPLATES: TemplateInfo[] = [
  { id: 'booking', label: 'Pick your slot', hint: 'Send their booking link', usesBookingLink: true },
  { id: 'confirmation', label: 'Meeting confirmed', hint: 'Date, time and Meet link' },
  { id: 'reminder', label: 'Reminder', hint: 'Nudge before the call' },
  { id: 'reschedule', label: 'Reschedule', hint: 'Ask to move the meeting', usesBookingLink: true },
  { id: 'shortlisted', label: 'Shortlisted', hint: 'Next round for a candidate', usesBookingLink: true },
  { id: 'followup', label: 'Thank you', hint: 'Follow-up after the call' },
  { id: 'custom', label: 'Custom message', hint: 'Write your own', isCustom: true },
  { id: 'moved', label: 'Meeting moved', hint: 'Sent when you move a meeting', auto: true },
  { id: 'cancelled', label: 'Meeting cancelled', hint: 'Sent when you cancel a meeting', auto: true },
  { id: 'team_voucher', label: 'Team voucher', hint: 'Sent from Admin -> Vouchers', auto: true },
];

export const MAX_FIELD = { name: 80, title: 120, note: 1500, subject: 150, body: 5000, link: 500, team: 80, code: 60, product: 80, event: 80 };

/** Brands an email can be sent as. */
export const BRANDS = {
  cyberhx: { name: 'CyberHx', site: 'cyberhx.com', url: 'https://cyberhx.com', tagline: 'Global cybersecurity community', logo: ['cyber', 'hx'] },
  pinaka: { name: 'Pinaka CTF', site: 'pinakactf.com', url: 'https://pinakactf.com', tagline: 'Capture The Flag', logo: ['Pinaka ', 'CTF'] },
} as const;
export type BrandId = keyof typeof BRANDS;

const C = {
  page: '#05070c',
  card: '#0b111d',
  line: '#1b2436',
  text: '#e8ecf3',
  muted: '#93a0b8',
  lime: '#c6f135',
  ink: '#071003',
};

export const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const safeUrl = (u?: string | null) => (u && /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : '');

export const firstName = (n?: string) => (n || '').trim().split(/\s+/)[0] || '';

export function fmtWhen(start?: string | null, end?: string | null) {
  if (!start) return { date: '', time: '', length: '' };
  const s = new Date(start);
  if (Number.isNaN(s.getTime())) return { date: '', time: '', length: '' };
  const tz = { timeZone: 'Asia/Kolkata' } as const;
  const date = s.toLocaleDateString('en-IN', { ...tz, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = `${s.toLocaleTimeString('en-IN', { ...tz, hour: 'numeric', minute: '2-digit' })} IST`;
  let length = '';
  if (end) {
    const mins = Math.round((new Date(end).getTime() - s.getTime()) / 60000);
    if (mins > 0) length = mins % 60 === 0 ? `${mins / 60} hour${mins === 60 ? '' : 's'}` : `${mins} minutes`;
  }
  return { date, time, length };
}

export interface Layout {
  preheader: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[]; // already-escaped HTML is NOT allowed: plain text only
  details?: [string, string][];
  cta?: { label: string; url: string };
  note?: string;
  /** Promotional mail: adds an unsubscribe line to the footer. */
  unsubscribeUrl?: string;
  /** Optional banner image (https) shown above the heading. */
  image?: string;
  /** Which brand the email is from (logo, footer, sign-off). Default CyberHx. */
  brand?: BrandId;
  /** Person signing the email, e.g. "Kush" (shown above Team CyberHx). */
  signer?: string;
  /** Simple, letter-style email (no card, button or images): Gmail puts these in Primary far more often. */
  plain?: boolean;
  /** A voucher ticket (discount, product, code) shown after the paragraphs. */
  voucher?: { label: string; amount: string; product: string; code: string; expires?: string; accent?: string; sub?: string };
  /** Accent for the top stripe and eyebrow (default lime). */
  accent?: string;
}

/** The voucher ticket: big discount, product, and the code in a dashed coupon. Email-safe tables only. */
function voucherBlock(v: NonNullable<Layout['voucher']>) {
  const a = v.accent || C.lime;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 26px;border:2px dashed ${a};border-radius:16px;border-collapse:separate;background:#0d1524;">
  <tr><td style="padding:24px 22px 4px;text-align:center;">
    <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:${a};">${esc(v.label)}</p>
    <p style="margin:12px 0 0;font-size:${v.amount.length > 8 ? 30 : 46}px;line-height:1.1;font-weight:800;letter-spacing:-.02em;color:#ffffff;">${esc(v.amount)}</p>
    <p style="margin:10px 0 0;font-size:15px;line-height:1.5;color:${C.text};">${esc(v.sub || `on ${v.product}`)}</p>
  </td></tr>
  <tr><td style="padding:18px 22px 24px;text-align:center;">
    <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${C.muted};">Your voucher code</p>
    <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto;"><tr><td style="padding:13px 18px;border-radius:10px;background:#05070c;border:1px solid ${C.line};font-family:'SFMono-Regular',Menlo,Consolas,'Courier New',monospace;font-size:19px;font-weight:700;letter-spacing:.06em;color:${a};word-break:break-all;">${esc(v.code)}</td></tr></table>
    ${v.expires ? `<p style="margin:12px 0 0;font-size:12px;color:${C.muted};">Apply before ${esc(v.expires)}</p>` : ''}
  </td></tr>
</table>`;
}

/** Letter-style HTML: looks like a normal email someone typed, which is what inbox filters expect from a person. */
function plainLayout(o: Layout) {
  const B = BRANDS[o.brand || 'cyberhx'];
  const para = (t: string) => `<p style="margin:0 0 14px;">${esc(t).replace(/\n/g, '<br>')}</p>`;
  const details = (o.details || []).filter(([, v]) => v).map(([k, v]) => `${esc(k)}: <b>${esc(v)}</b>`).join('<br>');
  const link = o.cta && safeUrl(o.cta.url) ? `<p style="margin:0 0 14px;">${esc(o.cta.label)}: <a href="${esc(safeUrl(o.cta.url))}">${esc(safeUrl(o.cta.url))}</a></p>` : '';
  const unsub = safeUrl(o.unsubscribeUrl)
    ? `<p style="margin:24px 0 0;font-size:12px;color:#777;">You are getting this because you joined ${esc(B.name)} updates. <a href="${esc(safeUrl(o.unsubscribeUrl))}" style="color:#777;">Unsubscribe</a></p>`
    : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(o.heading)}</title></head>
<body style="margin:0;padding:16px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222;">
<div style="max-width:600px;">
${o.paragraphs.filter(Boolean).map(para).join('')}
${details ? `<p style="margin:0 0 14px;">${details}</p>` : ''}
${link}
${o.note?.trim() ? para(o.note.trim()) : ''}
<p style="margin:18px 0 0;">Regards,<br>${o.signer ? `${esc(o.signer)}<br>` : ''}Team ${esc(B.name)}<br>${B.site}</p>
${unsub}
</div>
</body></html>`;
}

export function layout(o: Layout) {
  if (o.plain) return plainLayout(o);
  const B = BRANDS[o.brand || 'cyberhx'];
  const accent = o.accent || C.lime;
  const p = o.paragraphs
    .filter(Boolean)
    .map((t) => `<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:${C.text};">${esc(t).replace(/\n/g, '<br>')}</p>`)
    .join('');
  const details = o.details?.filter(([, v]) => v).length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;border:1px solid ${C.line};border-radius:12px;border-collapse:separate;">
        ${o.details
          .filter(([, v]) => v)
          .map(
            ([k, v], i) => `<tr><td style="padding:14px 18px;${i ? `border-top:1px solid ${C.line};` : ''}font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${C.muted};width:110px;vertical-align:top;">${esc(k)}</td><td style="padding:14px 18px;${i ? `border-top:1px solid ${C.line};` : ''}font-size:15px;color:${C.text};font-weight:600;">${esc(v)}</td></tr>`,
          )
          .join('')}
      </table>`
    : '';
  const cta = o.cta && safeUrl(o.cta.url)
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 24px;"><tr><td style="border-radius:8px;background:${C.lime};">
        <a href="${esc(safeUrl(o.cta.url))}" style="display:inline-block;padding:14px 26px;font-size:15px;font-weight:700;color:${C.ink};text-decoration:none;border-radius:8px;">${esc(o.cta.label)} &rarr;</a>
      </td></tr></table>
      <p style="margin:0 0 20px;font-size:12px;color:${C.muted};word-break:break-all;">Or open: <a href="${esc(safeUrl(o.cta.url))}" style="color:${C.lime};">${esc(safeUrl(o.cta.url))}</a></p>`
    : '';
  const note = o.note?.trim()
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 20px;"><tr><td style="padding:16px 18px;border-left:3px solid ${C.lime};background:#0f1726;border-radius:0 10px 10px 0;font-size:15px;line-height:1.6;color:${C.text};">${esc(o.note.trim()).replace(/\n/g, '<br>')}</td></tr></table>`
    : '';

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark light"><title>${esc(o.heading)}</title></head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <tr><td style="padding:0 4px 20px;">
      <span style="font-size:22px;font-weight:800;letter-spacing:-.02em;color:#ffffff;">${esc(B.logo[0])}<span style="color:${C.lime};">${esc(B.logo[1])}</span></span>
    </td></tr>
    <tr><td style="background:${C.card};border:1px solid ${C.line};border-radius:16px;overflow:hidden;">
      <div style="height:4px;background:${accent};font-size:0;line-height:0;">&nbsp;</div>${
        safeUrl(o.image) ? `<img src="${esc(safeUrl(o.image))}" alt="" width="560" style="display:block;width:100%;height:auto;border:0;">` : ''
      }
      <div style="padding:32px 32px 12px;">
        <p style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${accent};">${esc(o.eyebrow)}</p>
        <h1 style="margin:0 0 20px;font-size:26px;line-height:1.2;font-weight:800;color:#ffffff;">${esc(o.heading)}</h1>
        ${p}${o.voucher ? voucherBlock(o.voucher) : ''}${details}${cta}${note}
        <p style="margin:8px 0 20px;font-size:15px;line-height:1.6;color:${C.text};">Regards,<br>${o.signer ? `<strong>${esc(o.signer)}</strong><br>Team ${esc(B.name)}` : `<strong>Team ${esc(B.name)}</strong>`}</p>
      </div>
    </td></tr>
    <tr><td style="padding:20px 8px 0;font-size:12px;line-height:1.6;color:${C.muted};text-align:center;">
      ${esc(B.name)} &middot; ${esc(B.tagline)} &middot; <a href="${B.url}" style="color:${C.muted};">${B.site}</a><br>
      Questions? Just reply to this email.${
        safeUrl(o.unsubscribeUrl)
          ? `<br>You are getting this because you joined ${esc(B.name)} updates. <a href="${esc(safeUrl(o.unsubscribeUrl))}" style="color:${C.muted};text-decoration:underline;">Unsubscribe</a>`
          : ''
      }
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>`;
}

export function textVersion(o: Layout) {
  const B = BRANDS[o.brand || 'cyberhx'];
  return [
    o.heading,
    '',
    ...o.paragraphs.filter(Boolean),
    ...(o.voucher ? ['', `${o.voucher.label}: ${o.voucher.amount} ${o.voucher.sub || `on ${o.voucher.product}`}`, `Your voucher code: ${o.voucher.code}`, o.voucher.expires ? `Apply before ${o.voucher.expires}` : '', ''] : []),
    ...(o.details || []).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    o.cta && safeUrl(o.cta.url) ? `\n${o.cta.label}: ${safeUrl(o.cta.url)}` : '',
    o.note?.trim() ? `\n${o.note.trim()}` : '',
    '',
    'Regards,',
    ...(o.signer ? [o.signer] : []),
    `Team ${B.name}`,
    B.site,
    safeUrl(o.unsubscribeUrl) ? `\nUnsubscribe: ${safeUrl(o.unsubscribeUrl)}` : '',
  ]
    .filter((l) => l !== undefined)
    .join('\n');
}

/** "12 hours" -> "12-hour" (as in "a 12-hour CTF"). */
const hourly = (d: string) => d.replace(/^(\d+)\s*hours?$/i, '$1-hour');

export function renderEmail(id: TemplateId, v: EmailVars): { subject: string; html: string; text: string } {
  const who = firstName(v.name);
  const hi = who ? `Hi ${who},` : 'Hi there,';
  const title = (v.title || 'meeting').trim();
  const Title = title.charAt(0).toUpperCase() + title.slice(1);
  const subj = `CyberHx ${title}`;
  const { date, time, length } = fmtWhen(v.start, v.end);
  const meet = safeUrl(v.meetLink);
  const booking = safeUrl(v.bookingLink);
  const details: [string, string][] = [
    ['Meeting', Title],
    ['Date', date],
    ['Time', time],
    ['Length', length],
    ['Where', meet ? 'Google Meet' : ''],
  ];

  let o: Layout;
  let subject: string;

  switch (id) {
    case 'booking': {
      const isInterview = /interview/i.test(title);
      subject = isInterview ? 'Congratulations! Book your CyberHx interview' : `Book your ${subj}`;
      o = {
        preheader: isInterview ? 'Thank you for applying to CyberHx. Choose your interview slot.' : 'Choose a time that suits you',
        eyebrow: isInterview ? 'Congratulations' : 'Pick your slot',
        heading: isInterview ? (who ? `Congratulations, ${who}!` : 'Congratulations!') : who ? `${who}, choose your time.` : 'Choose your time.',
        paragraphs: [
          hi,
          ...(isInterview ? ['Thank you for applying to CyberHx. We enjoyed going through your application and we are happy to invite you to an interview.'] : []),
          isInterview
            ? 'Please pick a slot that works for you. It takes less than a minute, and the Google Meet link is added to your calendar as soon as you confirm.'
            : `We would like to set up your ${title} with CyberHx. Please pick a slot that works for you. It takes less than a minute, and the Google Meet link is added to your calendar as soon as you confirm.`,
          booking ? '' : 'Reply to this email with two or three times that suit you and we will send the invite.',
        ],
        cta: booking ? { label: 'Choose your slot', url: booking } : undefined,
        note: v.note,
      };
      break;
    }
    case 'confirmation':
      subject = date ? `Confirmed: your ${subj} on ${date}` : `Confirmed: your ${subj}`;
      o = {
        preheader: `${Title}${date ? ` · ${date}, ${time}` : ''}`,
        eyebrow: 'Meeting confirmed',
        heading: who ? `You're booked, ${who}.` : "You're booked.",
        paragraphs: [hi, v.inviteSent === false
          ? `Your ${title} with CyberHx is confirmed. The details are below. Join with the Google Meet button at the meeting time.`
          : `Your ${title} with CyberHx is confirmed. The details are below, and the calendar invite is already in your inbox.`],
        details,
        cta: meet ? { label: 'Join Google Meet', url: meet } : undefined,
        note: v.note,
      };
      break;
    case 'reminder':
      subject = date ? `Reminder: your ${subj} on ${date} at ${time}` : `Reminder: your ${subj}`;
      o = {
        preheader: `Starts ${date ? `${date}, ${time}` : 'soon'}`,
        eyebrow: 'Reminder',
        heading: who ? `See you soon, ${who}.` : 'See you soon.',
        paragraphs: [hi, `A quick reminder about your ${title} with CyberHx. Please join a couple of minutes early so we can start on time.`],
        details,
        cta: meet ? { label: 'Join Google Meet', url: meet } : undefined,
        note: v.note,
      };
      break;
    case 'reschedule':
      subject = `Can we reschedule your ${subj}?`;
      o = {
        preheader: 'We need to move our meeting',
        eyebrow: 'Reschedule',
        heading: "Let's find a better time.",
        paragraphs: [
          hi,
          `Something has come up on our side and we need to move your ${title}${date ? ` planned for ${date} at ${time}` : ''}. Sorry for the change.`,
          booking ? 'Please pick a new time that works for you:' : 'Please reply with two or three times that suit you and we will send a new invite.',
        ],
        cta: booking ? { label: 'Pick a new time', url: booking } : undefined,
        note: v.note,
      };
      break;
    case 'moved': {
      const was = v.previousStart ? fmtWhen(v.previousStart, null) : null;
      subject = date ? `New time: your ${subj} is now ${date} at ${time}` : `New time for your ${subj}`;
      o = {
        preheader: `Moved to ${date ? `${date}, ${time}` : 'a new time'}`,
        eyebrow: 'Meeting moved',
        heading: who ? `${who}, your meeting has a new time.` : 'Your meeting has a new time.',
        paragraphs: [
          hi,
          `We have moved your ${title}${was?.date ? ` from ${was.date} at ${was.time}` : ''} to the new time below. Your calendar invite has been updated, and the Google Meet link stays the same.`,
          'If the new time does not work for you, just reply to this email.',
        ],
        details,
        cta: meet ? { label: 'Join Google Meet', url: meet } : undefined,
        note: v.note,
      };
      break;
    }
    case 'cancelled':
      subject = date ? `Cancelled: your ${subj} on ${date}` : `Cancelled: your ${subj}`;
      o = {
        preheader: `${Title}${date ? ` on ${date}` : ''} is cancelled`,
        eyebrow: 'Meeting cancelled',
        heading: 'Your meeting is cancelled.',
        paragraphs: [
          hi,
          `Your ${title}${date ? ` on ${date} at ${time}` : ''} has been cancelled and removed from your calendar. Sorry for any inconvenience.`,
          booking ? 'You can book a new time here:' : 'If you would like a new time, just reply to this email.',
        ],
        cta: booking ? { label: 'Book a new time', url: booking } : undefined,
        note: v.note,
      };
      break;
    case 'shortlisted':
      subject = 'You have been shortlisted at CyberHx';
      o = {
        preheader: 'Next round: your interview',
        eyebrow: 'Shortlisted',
        heading: who ? `Congratulations, ${who}!` : 'Congratulations!',
        paragraphs: [
          hi,
          'Thank you for applying to CyberHx. We enjoyed going through your application and would like to move you to the next round.',
          date ? 'Your interview details are below.' : booking ? 'Please choose an interview slot that suits you:' : 'We will be in touch shortly with your interview time.',
        ],
        details: date ? details : undefined,
        cta: meet && date ? { label: 'Join Google Meet', url: meet } : booking ? { label: 'Choose your interview slot', url: booking } : undefined,
        note: v.note,
      };
      break;
    case 'followup':
      subject = who ? `Thanks for your time, ${who}` : 'Thanks for your time';
      o = {
        preheader: 'Thank you for meeting with CyberHx',
        eyebrow: 'Thank you',
        heading: 'Thanks for meeting with us.',
        paragraphs: [
          hi,
          `It was great speaking with you${title !== 'meeting' ? ` in our ${title}` : ''}. We will go through everything we discussed and get back to you with next steps soon.`,
          'If anything comes to mind in the meantime, just reply to this email.',
        ],
        note: v.note,
      };
      break;
    case 'team_voucher': {
      // Wording kept calm on purpose: no "free", no "% off", no shouting. Sales words push mail into Promotions or spam.
      const team = (v.team || '').trim() || 'your team';
      const event = (v.event || '').trim() || 'our CTF';
      const product = (v.product || '').trim() || 'CAPT certification';
      const rank = Number(v.rank) || 0;
      const top10 = (v.tier || (rank && rank <= 10 ? 10 : 50)) <= 10;
      const tierName = (v.tierLabel || '').trim() || (top10 ? 'Top 10' : 'Top 50');
      const custom = (v.prize || '').trim();
      const pct = Math.min(100, Math.max(1, Math.round(Number(v.discount) || 80)));
      const full = !custom && pct >= 100;
      const members = Math.max(0, Math.min(50, Math.round(Number(v.members) || 0)));
      const accent = /^#[0-9a-f]{6}$/i.test(v.color || '') ? v.color! : /null\s*origin/i.test(event) ? '#ff4545' : top10 ? '#f5c542' : C.lime;
      const amount = custom ? (custom.length <= 22 ? custom : 'Claim your prize') : full ? 'Claim your voucher' : `${pct}%`;
      const ticketSub = custom ? (custom.length <= 22 ? `for ${team}` : custom) : full ? `for the ${product}` : `towards the ${product}`;
      const reward = custom ? custom : full ? `a voucher for the ${product}` : `${/^(8|11|18)/.test(String(pct)) ? 'an' : 'a'} ${pct}% voucher towards the ${product}`;
      const what = custom ? 'prize' : `${product} voucher`;
      const until = v.expires && /^\d{4}-\d{2}-\d{2}$/.test(v.expires)
        ? new Date(`${v.expires}T12:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
        : '';
      const redeem = safeUrl(v.redeemUrl) || 'https://pentestlab.cyberhx.com/capt';
      const code = (v.code || '').trim() || '—';
      const share = members > 1
        ? `Up to ${members} members of your team can use this code, so share it only with your team.`
        : 'The code belongs to your team, so please keep it private.';
      const place = rank ? `#${rank}` : `in the ${tierName}`;
      const praise = top10 ? 'That is an exceptional result, and the whole team should be proud of it.' : 'It took real skill and patience to get there, and we noticed.';
      const gets = full || custom ? `As a thank-you, your team can claim ${reward}.` : `As a thank-you from all of us at CyberHx, your team gets ${reward}.`;
      if (v.special) {
        // Not tied to a CTF: an invitation to the Pentest Lab with a personal code. Same calm wording rules.
        const who = team === 'your team' || /^there$/i.test(team) ? '' : team;
        const hi = who ? `Hi ${who},` : 'Hi there,';
        const keep = members > 1
          ? `Up to ${members} people can use this code, so you are welcome to share it with friends or classmates.`
          : 'This code was made for you, so please keep it private.';
        const until2 = until ? `. Please apply it before ${until}` : '';
        const intro = `CyberHx Pentest Lab is now open to learners everywhere. We are inviting students and professionals from every university and every country to train on real, hands-on labs and earn the ${product}.`;
        const offer = custom ? `To welcome you, CyberHx has a special offer for you: ${custom}.` : `To welcome you, CyberHx is giving you a special voucher: ${reward}.`;
        if (v.plain) {
          subject = who ? `${who}, a CyberHx Pentest Lab voucher for you` : 'A CyberHx Pentest Lab voucher for you';
          o = {
            plain: true,
            signer: (v.signer || '').trim() || undefined,
            preheader: '',
            eyebrow: '',
            heading: subject,
            paragraphs: [hi, intro, offer],
            details: [['Your voucher code', code], ['Apply before', until]],
            note: `You can use it at ${redeem}${until2}. ${keep}${v.note?.trim() ? `\n\n${v.note.trim()}` : '\n\nIf you have any questions, just reply to this email.'}`,
          };
          break;
        }
        subject = who ? `${who}, your CyberHx Pentest Lab voucher` : 'Your CyberHx Pentest Lab voucher';
        o = {
          accent,
          preheader: 'CyberHx Pentest Lab is open worldwide. Your special voucher is inside.',
          eyebrow: 'CyberHx Pentest Lab · Worldwide',
          heading: 'A special voucher, just for you.',
          paragraphs: [hi, intro, offer],
          voucher: { label: 'Special voucher', amount, sub: ticketSub, product, code, expires: until, accent },
          cta: { label: custom ? 'Claim your offer' : 'Claim your voucher', url: redeem },
          note: v.note || `Enter the code at checkout${until ? ` and apply it before ${until}` : ''}. ${keep}`,
        };
        break;
      }
      if (v.plain) {
        // Reads like a note from a person: no banner, no coupon box, no button.
        subject = `${team}: your ${event} result${rank ? ` (rank #${rank})` : ''}`;
        o = {
          plain: true,
          signer: (v.signer || '').trim() || undefined,
          preheader: '',
          eyebrow: '',
          heading: subject,
          paragraphs: [`Hi ${team},`, `Congratulations on finishing ${place} at ${event}. ${praise}`, gets],
          details: [[full || custom ? 'Your voucher code' : 'Your discount code', code], ['Apply before', until]],
          note: `You can use it at ${redeem}${until ? `. Please apply it before ${until}` : ''}. ${share}${v.note?.trim() ? `\n\n${v.note.trim()}` : '\n\nIf you have any questions, just reply to this email.'}`,
        };
        break;
      }
      subject = `${team}, ${rank ? `rank #${rank}` : tierName} at ${event}: claim your ${what}`;
      o = {
        accent,
        preheader: `${team} finished ${rank ? `#${rank}` : tierName} at ${event}. Your ${custom ? 'prize' : 'voucher'} is inside.`,
        eyebrow: `${tierName} · ${event}`,
        heading: `${rank ? `Rank #${rank}` : tierName}. ${top10 ? 'Exceptional work' : 'Well played'}, ${team}.`,
        paragraphs: [
          `Hi ${team},`,
          top10
            ? `Out of every team that played ${event}, ${team} finished ${rank ? `at rank #${rank}` : `in the ${tierName}`}. That is a place earned at the keyboard, one flag at a time, and it deserves more than a line on a scoreboard.`
            : `Out of every team that played ${event}, ${team} finished ${rank ? `at rank #${rank}` : `in the ${tierName}`}. That takes skill, patience and a lot of late hours, and we noticed.`,
          gets,
        ],
        voucher: { label: `${tierName}${rank ? ` · Rank #${rank}` : ''}`, amount, sub: ticketSub, product, code, expires: until, accent },
        cta: { label: custom ? 'Claim your prize' : 'Claim your voucher', url: redeem },
        note: v.note || `Enter the code at checkout${until ? ` and apply it before ${until}` : ''}. ${share}`,
      };
      break;
    }
    case 'custom':
    default: {
      subject = (v.subject || '').trim() || 'A message from CyberHx';
      const paras = (v.body || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
      o = {
        preheader: paras[0]?.slice(0, 120) || subject,
        eyebrow: 'CyberHx',
        heading: subject,
        paragraphs: [hi, ...paras],
        cta: meet ? { label: 'Join Google Meet', url: meet } : undefined,
        note: v.note,
      };
    }
  }

  return { subject: subject.slice(0, 200), html: layout(o), text: textVersion(o) };
}

/* ───────── Event registration confirmation (cyberhx.com/<event>?registrationform) ─────────
   Sent once per team to the captain by api/voucher-queue.ts (registration_mail_queue). Calm wording, no sales words. */
export interface RegistrationVars {
  captain: string;
  team: string;
  event: string; // "Null Origin: Beyond the Earth"
  date: string; // "February 2027"
  duration: string; // "24 hours"
  where: string; // "Online, worldwide"
  players: string[]; // teammates' names (captain not included)
  organization: string;
  code: string; // the team's own referral code
  referralUrl: string;
  eventUrl: string;
}

export function renderRegistrationEmail(v: RegistrationVars): { subject: string; html: string; text: string } {
  const who = firstName(v.captain);
  const team = (v.team || '').trim() || 'your team';
  const players = [`${(v.captain || '').trim()} (captain)`, ...(v.players || []).map((p) => p.trim()).filter(Boolean)].join(', ');
  const o: Layout = {
    preheader: `${team} is registered for ${v.event}. Your referral link is inside.`,
    eyebrow: 'Registration confirmed',
    heading: `${team} is registered.`,
    paragraphs: [
      who ? `Hi ${who},` : 'Hi there,',
      `Your team is registered for ${v.event}, the CyberHx international ${hourly(v.duration)} Capture The Flag on ${v.date}. We will email you the login details before the CTF begins.`,
      'Teammates you added are part of the team already. If anything needs to change, just reply to this email.',
    ],
    details: [
      ['Team', team],
      ['Players', players],
      ['College / org', v.organization],
      ['Event', v.event],
      ['When', v.date],
      ['Duration', v.duration],
      ['Where', v.where],
    ],
    cta: { label: 'Event details', url: v.eventUrl },
    note: `Invite other teams with your referral link: ${v.referralUrl}\nEvery team that registers through it is counted under ${team}. Your code: ${v.code}`,
  };
  return { subject: `${team} is registered for ${v.event}`.slice(0, 200), html: registrationHtml(v, team, who, players), text: textVersion(o) };
}

/* Premium white layout that matches the registration page: astronaut cover, black text and buttons, gold referral code.
   Table-based with inline styles so Gmail, Outlook and Apple Mail render it the same. */
function registrationHtml(v: RegistrationVars, team: string, who: string, players: string): string {
  const passUrl = `${v.referralUrl.split('?')[0]}/pass?code=${encodeURIComponent(v.code)}`;
  const passImg = `${v.referralUrl.split('?')[0]}/pass.png?code=${encodeURIComponent(v.code)}&n=${encodeURIComponent(v.captain)}`;
  const F = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,Helvetica,Arial,sans-serif";
  const share = `We're playing ${v.event}, a free ${hourly(v.duration)} space security CTF by CyberHx. Register your team here:`;
  const shares: [string, string][] = [
    ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(`${share} ${v.referralUrl}`)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(v.referralUrl)}`],
    ['X', `https://twitter.com/intent/tweet?text=${encodeURIComponent(share)}&url=${encodeURIComponent(v.referralUrl)}`],
  ];
  const facts: [string, string][] = [['When', v.date], ['Duration', v.duration], ['Where', v.where], ['Team size', '1 to 4 players']];
  const fact = (k: string, val: string) => `<td width="50%" valign="top" style="padding:14px 16px;background:#0d0d0f;border:1px solid #1c1c1f;">
      <p style="margin:0;font-size:12px;color:#8e8e93;">${esc(k)}</p><p style="margin:4px 0 0;font-size:15px;font-weight:600;color:#ffffff;">${esc(val)}</p></td>`;
  const rows: [string, string][] = [['Team', team], ['Players', players], ['College / org', v.organization]];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">
<title>${esc(team)} is registered</title></head>
<body style="margin:0;padding:0;background:#ffffff;font-family:${F};color:#1d1d1f;-webkit-font-smoothing:antialiased;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(`${team} is registered for ${v.event}. Your referral link is inside.`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;"><tr><td align="center" style="padding:28px 14px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
  <tr><td style="padding:0 6px 22px;">
    <span style="font-size:22px;font-weight:800;letter-spacing:-.02em;color:#1d1d1f;">cyber<span style="color:#3f6212;">hx</span></span>
  </td></tr>

  <tr><td style="background:#000000;border-radius:24px;overflow:hidden;">
    <img src="https://cyberhx.com/events/bte-astronaut.jpg" width="600" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:24px 24px 0 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:6px 28px 28px;">
      <p style="margin:0;"><span style="display:inline-block;padding:6px 12px;border-radius:999px;background:#1c1c1e;border:1px solid #2c2c2e;font-size:12px;font-weight:600;color:#ffffff;"><span style="color:#34c759;">&#9679;</span>&nbsp; Registration confirmed</span></p>
      <h1 style="margin:16px 0 8px;font-size:36px;line-height:1.05;letter-spacing:-.04em;font-weight:800;color:#ffffff;">${esc(team)} is registered.</h1>
      <p style="margin:0;font-size:15.5px;line-height:1.55;color:#a1a1a6;">${esc(v.event)} &middot; the CyberHx international ${esc(hourly(v.duration))} Capture The Flag.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;border-collapse:collapse;">
        <tr>${fact(...facts[0])}${fact(...facts[1])}</tr><tr>${fact(...facts[2])}${fact(...facts[3])}</tr>
      </table>
    </td></tr></table>
  </td></tr>

  <tr><td style="padding:28px 0 0;">
    <p style="margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b;">Your mission boarding pass</p>
    <a href="${esc(passUrl)}" style="text-decoration:none;"><img src="${esc(passImg)}" width="600" alt="Boarding pass for ${esc(who || team)}, team ${esc(team)}" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:14px;"></a>
    <p style="margin:10px 0 0;font-size:13px;line-height:1.5;color:#6e6e73;">Save it and post it with <b style="color:#1d1d1f;">#cyberhx #beyondtheearth</b>. Its QR code proves you're registered. Teammates get their own pass from the link below.</p>
  </td></tr>

  <tr><td style="padding:30px 6px 6px;font-size:15.5px;line-height:1.65;color:#3a3a3c;">
    <p style="margin:0 0 14px;">${who ? `Hi ${esc(who)},` : 'Hi there,'}</p>
    <p style="margin:0 0 14px;">Your team is in. We will email you the exact start time and the login details before the CTF begins.</p>
    <p style="margin:0;">Teammates you added are part of the team already. If anything needs to change, just reply to this email.</p>
  </td></tr>

  <tr><td style="padding:22px 0 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ececf0;border-radius:20px;">
      ${rows.map(([k, val], i) => `<tr><td style="padding:14px 20px;${i ? 'border-top:1px solid #f0f0f3;' : ''}font-size:13.5px;color:#86868b;width:120px;" valign="top">${esc(k)}</td><td style="padding:14px 20px;${i ? 'border-top:1px solid #f0f0f3;' : ''}font-size:14.5px;font-weight:600;color:#1d1d1f;">${esc(val)}</td></tr>`).join('')}
    </table>
  </td></tr>

  <tr><td style="padding:22px 0 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ececf0;border-radius:24px;background:#ffffff;"><tr><td style="padding:26px 24px;">
      <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b;">Your referral link</p>
      <h2 style="margin:6px 0 6px;font-size:22px;letter-spacing:-.02em;font-weight:750;color:#1d1d1f;">Bring more teams to the CTF</h2>
      <p style="margin:0 0 18px;font-size:14.5px;line-height:1.55;color:#6e6e73;">Every team that registers through your link is counted under ${esc(team)} on the referral leaderboard.</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px;"><tr><td style="padding:12px 22px;border-radius:16px;background:#fdf3dc;border:1px solid #f0dcaa;text-align:center;">
        <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#9a6b12;">Code</p>
        <p style="margin:2px 0 0;font-size:24px;font-weight:800;letter-spacing:.06em;color:#5c3d05;">${esc(v.code)}</p>
      </td></tr></table>
      <p style="margin:0 0 16px;padding:13px 16px;border-radius:14px;background:#f5f5f7;font-size:13.5px;word-break:break-all;"><a href="${esc(v.referralUrl)}" style="color:#1d1d1f;text-decoration:none;">${esc(v.referralUrl)}</a></p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        ${shares.map(([l, u], i) => `<td width="33%" style="${i ? 'padding-left:8px;' : ''}"><a href="${esc(u)}" style="display:block;padding:12px 4px;border-radius:12px;border:1px solid #d2d2d7;background:#ffffff;text-align:center;font-size:13.5px;font-weight:650;color:#1d1d1f;text-decoration:none;">${esc(l)}</a></td>`).join('')}
      </tr></table>
    </td></tr></table>
  </td></tr>

  <tr><td align="center" style="padding:28px 0 0;">
    <a href="${esc(passUrl)}" style="display:inline-block;padding:16px 30px;border-radius:14px;background:#111317;color:#ffffff;font-size:15.5px;font-weight:700;text-decoration:none;">View your boarding pass &rarr;</a>
    <p style="margin:14px 0 0;font-size:13.5px;"><a href="${esc(v.eventUrl)}" style="color:#1d1d1f;font-weight:600;">Event details</a></p>
  </td></tr>

  <tr><td style="padding:28px 0 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ececf0;border-radius:20px;"><tr><td style="padding:20px 22px;">
      <p style="margin:0;font-size:15px;font-weight:750;color:#1d1d1f;">Make sure to follow CyberHx</p>
      <p style="margin:3px 0 14px;font-size:13px;color:#86868b;">Start times, hints and results are posted here first.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        ${([['LinkedIn', '#0A66C2', 'https://www.linkedin.com/company/cyberhx'], ['Instagram', '#D62976', 'https://www.instagram.com/cyberhx__'], ['X', '#000000', 'https://x.com/cyberhxofficial']] as const)
          .map(([l, c, u], i) => `<td width="33%" style="${i ? 'padding-left:8px;' : ''}"><a href="${u}" style="display:block;padding:11px 4px;border-radius:12px;background:#f5f5f7;text-align:center;font-size:13.5px;font-weight:700;color:${c};text-decoration:none;">Follow on ${l}</a></td>`).join('')}
      </tr></table>
    </td></tr></table>
  </td></tr>

  <tr><td style="padding:36px 6px 0;border-bottom:0;">
    <p style="margin:0;padding-top:20px;border-top:1px solid #ececf0;font-size:12.5px;line-height:1.6;color:#86868b;">CyberHx &middot; Global cybersecurity community &middot; <a href="https://cyberhx.com" style="color:#6e6e73;">cyberhx.com</a><br>You're getting this because your team registered for ${esc(v.event)}.</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`;
}

/* ───────── Team code (team dashboard: remove a player or delete the team) ─────────
   Sent to the captain by api/voucher-queue.ts (team_codes). One code per team, valid for 1 hour. */
export interface TeamCodeVars { captain: string; team: string; until: string; code: string; event: string; dashboardUrl: string }

export function renderTeamCodeEmail(v: TeamCodeVars): { subject: string; html: string; text: string } {
  const who = firstName(v.captain);
  const F = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,Helvetica,Arial,sans-serif";
  const subject = `${v.code} is your team code for ${v.team}`.slice(0, 200);
  const text = [
    who ? `Hi ${who},` : 'Hi,',
    '',
    `Someone asked to make a change to your team ${v.team} for ${v.event}: removing a player or deleting the team.`,
    `Your code: ${v.code}`,
    '',
    `It works until ${v.until}, for any change during that time. If this was not you, ignore this email and nothing changes.`,
    'Each team can remove players 2 times. Deleting a team cannot be undone.',
    '',
    v.dashboardUrl,
    '',
    'CyberHx · cyberhx.com',
  ].join('\n');
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#ffffff;font-family:${F};color:#1d1d1f;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Your team code for ${esc(v.team)}, valid until ${esc(v.until)}.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
  <tr><td style="padding:0 4px 22px;"><span style="font-size:22px;font-weight:800;letter-spacing:-.02em;">cyber<span style="color:#3f6212;">hx</span></span></td></tr>
  <tr><td style="border:1px solid #ececf0;border-radius:24px;padding:30px 26px;">
    <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b;">Team code</p>
    <h1 style="margin:8px 0 10px;font-size:26px;line-height:1.15;letter-spacing:-.03em;font-weight:800;">Confirm a change to ${esc(v.team)}</h1>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#3a3a3c;">${who ? `Hi ${esc(who)}, e` : 'E'}nter this code on your team dashboard to remove a player or delete the team.</p>
    <p style="margin:0 0 12px;text-align:center;"><span style="display:inline-block;padding:16px 26px;border-radius:16px;background:#111317;color:#ffffff;font-size:34px;font-weight:800;letter-spacing:.32em;">${esc(v.code)}</span></p>
    <p style="margin:0 0 20px;text-align:center;font-size:14px;color:#3a3a3c;">Works until <b>${esc(v.until)}</b></p>
    <p style="margin:0;font-size:13.5px;line-height:1.6;color:#6e6e73;">If this was not you, ignore this email and nothing changes. Each team can remove players 2 times. Deleting a team can't be undone.</p>
    <p style="margin:20px 0 0;"><a href="${esc(v.dashboardUrl)}" style="color:#1d1d1f;font-weight:700;">Open your team dashboard &rarr;</a></p>
  </td></tr>
  <tr><td style="padding:22px 4px 0;font-size:12.5px;color:#86868b;">CyberHx &middot; ${esc(v.event)} &middot; <a href="https://cyberhx.com" style="color:#6e6e73;">cyberhx.com</a></td></tr>
</table></td></tr></table></body></html>`;
  return { subject, html, text };
}
