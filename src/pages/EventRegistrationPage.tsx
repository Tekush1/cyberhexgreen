import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { Check, Copy, Gift, Loader2, Plus, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { eventBySlug } from '../data/events';
import { Seo } from '../features/seo/Seo';
import NotFoundPage from './NotFoundPage';

/* cyberhx.com/<event>?registrationform  (optionally &ref=CODE)
   Team registration with referral codes. The database (supabase/event_registrations.sql)
   does every check; this page only collects the form and shows the result. */

/** Events whose registration runs through this page. Keep in step with public.registration_open(). */
export const REGISTRATION_EVENTS = ['beyond-the-earth'];

const SITE = 'https://cyberhx.com';
const COUNTRIES = ['India', 'Bangladesh', 'Nepal', 'Sri Lanka', 'Pakistan', 'United Arab Emirates', 'Saudi Arabia', 'Singapore', 'Malaysia', 'Indonesia', 'Philippines', 'Vietnam', 'Japan', 'South Korea', 'Australia', 'United Kingdom', 'Germany', 'France', 'Netherlands', 'Italy', 'Spain', 'Poland', 'Romania', 'Turkey', 'Egypt', 'Nigeria', 'Kenya', 'South Africa', 'United States', 'Canada', 'Brazil', 'Mexico', 'Other'];

const inputCls = 'h-12 w-full rounded-xl border border-white/12 bg-black/40 px-4 text-[15px] text-white placeholder:text-white/35 focus:border-lime/70 focus:outline-none focus:ring-2 focus:ring-lime/25';
const labelCls = 'flex flex-col gap-1.5 text-[14px] text-white/75';
const legendCls = 'mb-3 font-mono text-[12px] tracking-[0.08em] text-lime';

/** A random id for this browser, so the database can allow one registration per browser every 5 minutes. */
const deviceId = () => {
  try {
    let id = localStorage.getItem('cyberhx-device');
    if (!id) { id = crypto.randomUUID(); localStorage.setItem('cyberhx-device', id); }
    return id;
  } catch { return ''; }
};

const refLink = (slug: string, code: string) => `${SITE}/${slug}?registrationform&ref=${encodeURIComponent(code)}`;

export const EventSlugRoute = () => {
  const { eventSlug = '' } = useParams();
  const [params] = useSearchParams();
  const event = eventBySlug(eventSlug);
  if (!event) return <NotFoundPage />;
  if (!params.has('registrationform') || !REGISTRATION_EVENTS.includes(eventSlug)) return <Navigate to={`/events/${eventSlug}`} replace />;
  return <EventRegistrationPage slug={eventSlug} />;
};

type Member = { name: string; email: string };
type Done = { team: string; code: string };

const EventRegistrationPage = ({ slug }: { slug: string }) => {
  const event = eventBySlug(slug)!;
  const [params] = useSearchParams();
  const refParam = (params.get('ref') || '').trim().toUpperCase().slice(0, 20);

  const [form, setForm] = useState({ team: '', country: 'India', org: '', name: '', email: '', phone: '', ref: refParam });
  const [members, setMembers] = useState<Member[]>([{ name: '', email: '' }]);
  const [agree, setAgree] = useState(false);
  const [inviter, setInviter] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<Done | null>(null);

  // Who invited you, and count one open of their link (once per browser and code).
  useEffect(() => {
    if (!refParam) return;
    supabase.rpc('referral_lookup', { p_event: slug, p_code: refParam }).then(({ data }) => setInviter(typeof data === 'string' ? data : null));
    const key = `ref-open:${slug}:${refParam}`;
    let seen = false;
    try { seen = localStorage.getItem(key) === '1'; localStorage.setItem(key, '1'); } catch { /* private mode */ }
    if (!seen) supabase.rpc('referral_open', { p_event: slug, p_code: refParam }).then(() => undefined);
  }, [slug, refParam]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setMember = (i: number, k: keyof Member, v: string) => setMembers((ms) => ms.map((m, j) => (j === i ? { ...m, [k]: v } : m)));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.org.trim().length < 2) { setError('Please enter your college or organisation.'); return; }
    if (!agree) { setError('Please accept the rules to register.'); return; }
    setBusy(true);
    const { data, error: err } = await supabase.rpc('register_team', {
      p_event: slug, p_team: form.team, p_country: form.country, p_org: form.org,
      p_name: form.name, p_email: form.email, p_phone: form.phone,
      p_members: members.filter((m) => m.name.trim()), p_ref: form.ref || null, p_device: deviceId(),
    });
    setBusy(false);
    const row = Array.isArray(data) ? data[0] : null;
    if (err || !row) { setError(err?.message || 'Something went wrong. Please try again.'); return; }
    setDone({ team: row.team_name, code: row.referral_code });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ink pt-24 pb-20 text-white">
      <Seo title={`Register · ${event.title} | CyberHx`} description={`Register your team for ${event.title}: ${event.subtitle}.`} path={`/events/${slug}`} noindex />
      {done ? <Success slug={slug} eventTitle={event.title} done={done} /> : (
        <section className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[13px] tracking-[0.08em] text-lime">REGISTRATION OPEN · {event.entry?.toUpperCase() || 'FREE'}</p>
            <h1 className="font-display text-[44px] leading-[1] tracking-[-0.03em] sm:text-[60px]">{event.title}</h1>
            <p className="max-w-md text-[17px] leading-relaxed text-white/65">{event.subtitle}. {event.highlights?.[1] ? `${event.highlights[1]}.` : ''}</p>
            <div className="grid max-w-md grid-cols-2 gap-2.5">
              {[['When', event.date], ['Duration', event.duration], ['Where', event.location], ['Team size', '1 to 4 players']].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/10 px-4 py-3">
                  <p className="text-[13px] text-white/50">{k}</p>
                  <p className="mt-1 font-semibold">{v}</p>
                </div>
              ))}
            </div>
            {inviter && (
              <div className="flex max-w-md items-center gap-3 rounded-xl border border-lime/30 bg-lime/[0.07] px-4 py-3">
                <Gift size={20} className="shrink-0 text-lime" aria-hidden />
                <p className="text-[15px] text-lime-300">Invited by <strong className="text-white">{inviter}</strong> · code <span className="font-mono">{refParam}</span></p>
              </div>
            )}
            <Link to={`/events/${slug}`} className="text-[15px] text-white/60 underline-offset-4 hover:text-white hover:underline">Event details and rules</Link>
          </div>

          <form onSubmit={submit} className="flex flex-col gap-6 rounded-[20px] border border-white/10 bg-white/[0.03] p-5 sm:p-8" noValidate>
            <div>
              <h2 className="text-[26px] font-bold">Register your team</h2>
              <p className="mt-1.5 text-[15px] text-white/55">Takes about two minutes.</p>
            </div>

            <fieldset className="flex flex-col gap-3.5">
              <legend className={legendCls}>01 · TEAM</legend>
              <label className={labelCls}>Team name<input className={inputCls} required maxLength={40} value={form.team} onChange={set('team')} placeholder="e.g. Orbit Breakers" /></label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={labelCls}>Country
                  <select className={inputCls} value={form.country} onChange={set('country')}>{COUNTRIES.map((c) => <option key={c} className="bg-ink">{c}</option>)}</select>
                </label>
                <label className={labelCls}>College or organisation<input className={inputCls} required minLength={2} maxLength={120} autoComplete="organization" value={form.org} onChange={set('org')} placeholder="e.g. IIT Delhi, Acme Security" /></label>
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3.5">
              <legend className={legendCls}>02 · CAPTAIN</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={labelCls}>Full name<input className={inputCls} required maxLength={80} autoComplete="name" value={form.name} onChange={set('name')} placeholder="Your name" /></label>
                <label className={labelCls}>Email<input className={inputCls} required type="email" maxLength={120} autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
              </div>
              <label className={labelCls}>Phone (WhatsApp)<input className={inputCls} type="tel" maxLength={30} autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" /></label>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
              <legend className={legendCls}>03 · TEAMMATES (UP TO 3)</legend>
              {members.map((m, i) => (
                <div key={i} className="grid grid-cols-[1fr_1.3fr_auto] gap-2.5">
                  <input className={inputCls} aria-label={`Teammate ${i + 2} name`} maxLength={80} value={m.name} onChange={(e) => setMember(i, 'name', e.target.value)} placeholder={`Teammate ${i + 2} name`} />
                  <input className={inputCls} aria-label={`Teammate ${i + 2} email`} type="email" maxLength={120} value={m.email} onChange={(e) => setMember(i, 'email', e.target.value)} placeholder="Email" />
                  <button type="button" onClick={() => setMembers((ms) => ms.filter((_, j) => j !== i))} aria-label={`Remove teammate ${i + 2}`}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-white/50 hover:text-white"><X size={16} /></button>
                </div>
              ))}
              {members.length < 3 && (
                <button type="button" onClick={() => setMembers((ms) => [...ms, { name: '', email: '' }])}
                  className="flex min-h-11 items-center gap-2 self-start rounded-xl border border-dashed border-white/20 px-4 text-[14px] text-white/75 hover:text-white">
                  <Plus size={16} aria-hidden />Add teammate</button>
              )}
              <p className="text-[13px] text-white/50">Playing solo is fine too.</p>
            </fieldset>

            <fieldset className="flex flex-col gap-2.5">
              <legend className={legendCls}>04 · REFERRAL</legend>
              <label className={labelCls}>Referral code
                <span className={`flex h-12 items-center gap-3 rounded-xl border px-4 ${inviter ? 'border-lime/35 bg-lime/[0.07]' : 'border-white/12 bg-black/40'}`}>
                  <input className="min-w-0 flex-1 bg-transparent font-mono text-[15px] uppercase text-white placeholder:normal-case placeholder:text-white/35 focus:outline-none"
                    maxLength={20} value={form.ref} onChange={set('ref')} placeholder="Optional" />
                  {inviter && form.ref === refParam && <span className="text-[13px] font-semibold text-lime">Applied</span>}
                </span>
              </label>
              <p className="text-[13px] text-white/50">{refParam ? 'Filled in from your invite link.' : 'Leave it empty if nobody referred you.'}</p>
            </fieldset>

            <label className="flex items-start gap-2.5 text-[14px] leading-relaxed text-white/75">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-[18px] w-[18px] accent-lime" />
              <span>I agree to the <Link to="/terms" className="text-lime hover:underline">rules and terms</Link> and the <Link to="/privacy" className="text-lime hover:underline">privacy policy</Link>. One account per player; shared flags get the team banned.</span>
            </label>

            {error && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-[14px] text-red-200">{error}</p>}

            <button type="submit" disabled={busy} className="btn btn-lime w-full disabled:opacity-60">
              {busy ? <><Loader2 size={18} className="animate-spin" aria-hidden />Registering…</> : 'Register team'}
            </button>
          </form>
        </section>
      )}
    </div>
  );
};

const Success = ({ slug, eventTitle, done }: { slug: string; eventTitle: string; done: Done }) => {
  const link = refLink(slug, done.code);
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState<{ opens: number; teams: number } | null>(null);
  useEffect(() => {
    supabase.rpc('referral_stats', { p_code: done.code }).then(({ data }) => {
      const r = Array.isArray(data) ? data[0] : null;
      if (r) setStats({ opens: Number(r.opens), teams: Number(r.teams) });
    });
  }, [done.code]);

  const text = `We're playing ${eventTitle}, a free 24-hour space security CTF by CyberHx. Register your team here:`;
  const shares = useMemo(() => [
    { label: 'Share on WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${text} ${link}`)}` },
    { label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}` },
    { label: 'Share on X', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(link)}` },
  ], [text, link]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-7 px-4 sm:px-6">
      <div className="flex flex-col items-start gap-3.5">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink"><Check size={28} strokeWidth={3} aria-hidden /></span>
        <h1 className="font-display text-[40px] leading-[1.05] tracking-[-0.03em] sm:text-[52px]">{done.team} is registered.</h1>
        <p className="text-[17px] leading-relaxed text-white/65">You're in for {eventTitle}. We've emailed a confirmation to the captain, and we'll send the start time and login details before the CTF.</p>
      </div>

      <div className="flex flex-col gap-5 rounded-[20px] border border-white/10 bg-white/[0.03] p-5 sm:p-8">
        <div>
          <p className="font-mono text-[12px] tracking-[0.08em] text-lime">YOUR REFERRAL LINK</p>
          <h2 className="mt-2 text-[26px] font-bold">Bring more teams to the CTF</h2>
          <p className="mt-1.5 text-[15px] leading-relaxed text-white/55">Every team that registers through your link is counted under {done.team}. Your code: <span className="font-mono text-white">{done.code}</span></p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <label className="flex h-[52px] min-w-0 flex-[1_1_320px] items-center rounded-xl border border-white/12 bg-black/40 px-4">
            <span className="sr-only">Your referral link</span>
            <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} className="w-full bg-transparent font-mono text-[14px] text-white focus:outline-none" />
          </label>
          <button type="button" onClick={copy} className="btn btn-lime">
            {copied ? <><Check size={18} aria-hidden />Copied</> : <><Copy size={18} aria-hidden />Copy link</>}
          </button>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {shares.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="flex min-h-11 items-center rounded-xl border border-white/12 px-4 text-[15px] text-white/90 hover:border-white/30 hover:text-white">{s.label}</a>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
          <div><p className="text-[32px] font-extrabold tabular-nums">{stats?.opens ?? 0}</p><p className="text-[14px] text-white/50">link opens</p></div>
          <div><p className="text-[32px] font-extrabold tabular-nums">{stats?.teams ?? 0}</p><p className="text-[14px] text-white/50">teams registered with your link</p></div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to={`/events/${slug}`} className="btn btn-ghost">Event details</Link>
      </div>
    </section>
  );
};

export default EventSlugRoute;
