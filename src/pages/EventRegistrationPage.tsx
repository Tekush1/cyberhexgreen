import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Calendar, Check, Clock, Copy, Gift, Globe2, Loader2, Plus, Trophy, Users, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { eventBySlug } from '../data/events';
import { Seo } from '../features/seo/Seo';
import NotFoundPage from './NotFoundPage';
import { EVENT_COUNTRIES } from '../data/eventCountries';
import { FINALE_PATH, FINALE_PER_REGION, regionForCode } from '../data/regions';
import { BoardingPassModal, FollowCyberHx } from '../components/events/BoardingPass';
import { DiscordBand } from '../components/events/DiscordBand';
import { AttendingModal } from '../components/events/AttendingPhoto';

/* cyberhx.com/<event>?registrationform  (optionally &ref=CODE)
   Team registration with referral codes. The database (supabase/event_registrations.sql)
   does every check; this page only collects the form and shows the result. */

/** Events whose registration runs through this page. Keep in step with public.registration_open(). */
export const REGISTRATION_EVENTS = ['beyond-the-earth'];

const SITE = 'https://cyberhx.com';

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
export type Done = { team: string; code: string; name: string; country: string; players: string[]; captain?: string };
const capKey = (slug: string) => `cyberhx-cap:${slug}`;
const COUNTRIES = [...EVENT_COUNTRIES.map((c) => c.name), 'Other'];

const EventRegistrationPage = ({ slug }: { slug: string }) => {
  const event = eventBySlug(slug)!;
  const [params] = useSearchParams();
  const refParam = (params.get('ref') || '').trim().toUpperCase().slice(0, 20);

  const [form, setForm] = useState({ team: '', country: 'India', org: '', name: '', email: '', phone: '', ref: refParam });
  const formRegion = regionForCode(EVENT_COUNTRIES.find((c) => c.name === form.country)?.code || '');
  const [members, setMembers] = useState<Member[]>([{ name: '', email: '' }]);
  const [agree, setAgree] = useState(false);
  const [inviter, setInviter] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<Done | null>(null);
  // This browser already registered a team: offer its boarding pass.
  const saved = useMemo(() => { try { return JSON.parse(localStorage.getItem(`cyberhx-pass:${slug}`) || 'null') as { team: string; code: string } | null; } catch { return null; } }, [slug]);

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
    try { localStorage.setItem(`cyberhx-pass:${slug}`, JSON.stringify({ team: row.team_name, code: row.referral_code })); } catch { /* private mode */ }
    try { sessionStorage.setItem(capKey(slug), form.email.trim()); } catch { /* private mode */ }
    setDone({ captain: form.name.trim(), team: row.team_name, code: row.referral_code, name: form.name.trim(), country: form.country, players: members.map((m) => m.name.trim()).filter(Boolean) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filled = [
    !!(form.team.trim() && form.org.trim()),
    !!(form.name.trim() && form.email.trim()),
    members.some((m) => m.name.trim()),
    !!form.ref.trim(),
  ];

  return (
    <div className="rg">
      <style>{CSS}</style>
      <Seo title={`Register your team · ${event.title} ${event.startDate.slice(0, 4)} | CyberHx`} description={`Free registration for ${event.title}: ${event.subtitle}. Teams of 1 to 4 from any country; every player gets a verified boarding pass.`} path={`/events/${slug}`} image={event.ogImage ? `https://cyberhx.com${event.ogImage}` : undefined} noindex />
      {done ? <Success slug={slug} eventTitle={event.title} date={event.date} done={done} /> : (
        <section className="rg-wrap rg-grid">
          <aside className="rg-side">
            <div className="rg-ticket">
              <div className="rg-cover" aria-hidden><img src="/events/bte-astronaut.jpg" alt="" width={1672} height={941} /></div>
              <p className="rg-pill"><span className="rg-dot" />Registration open · {event.entry || 'Free'}</p>
              <h1 className="rg-h1">{event.title}</h1>
              <p className="rg-sub">{event.subtitle}.{event.highlights?.[1] ? ` ${event.highlights[1]}.` : ''}</p>
              <dl className="rg-facts">
                {([[Calendar, 'When', event.date], [Clock, 'Duration', event.duration], [Globe2, 'Where', event.location], [Users, 'Team size', '1 to 4 players']] as const).map(([Icon, k, v]) => (
                  <div key={k}><dt><Icon size={14} aria-hidden />{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
            {saved?.code && (
              <Link to={`/${slug}/pass?code=${encodeURIComponent(saved.code)}`} className="rg-invite rg-saved">
                <img src="/events/bte-pass-template.jpg" alt="" width={44} height={44} />
                <p>You registered <strong>{saved.team}</strong><br /><span>View your boarding pass</span></p>
                <ArrowRight size={17} aria-hidden />
              </Link>
            )}
            {inviter && (
              <div className="rg-invite">
                <span className="rg-invite-ic"><Gift size={18} aria-hidden /></span>
                <p>Invited by <strong>{inviter}</strong><br /><span>Code <b>{refParam}</b> is applied to your team</span></p>
              </div>
            )}
            <div className="rg-links">
              <Link to={`/events/${slug}`}>Event details and rules <ArrowRight size={15} aria-hidden /></Link>
              <Link to={`/${slug}/leaderboard`}>Referral leaderboard <Trophy size={15} aria-hidden /></Link>
            </div>
          </aside>

          <div className="rg-col">
          {params.has('deleted') && <p role="status" className="rg-ok">Your team has been deleted. Its players can register again, in a new team or another one.</p>}
          <FindPass slug={slug} />
          <DiscordBand compact />
          <form onSubmit={submit} className="rg-card" noValidate>
            <header className="rg-card-head">
              <h2>Register your team</h2>
              <p>Takes about two minutes. Every field marked as required must be filled in.</p>
              <ol className="rg-steps" aria-label="Sections">
                {['Team', 'Captain', 'Teammates', 'Referral'].map((t, i) => (
                  <li key={t} className={filled[i] ? 'on' : ''}><span>{filled[i] ? <Check size={11} strokeWidth={3.5} aria-hidden /> : i + 1}</span>{t}</li>
                ))}
              </ol>
            </header>

            <fieldset className="rg-set">
              <legend><span>01</span>Team</legend>
              <label className="rg-field">Team name<input className="rg-in" required maxLength={40} value={form.team} onChange={set('team')} placeholder="e.g. Orbit Breakers" /></label>
              <div className="rg-two">
                <label className="rg-field">Country
                  <select className="rg-in rg-select" value={form.country} onChange={set('country')}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select>
                </label>
                <label className="rg-field">College or organisation<input className="rg-in" required minLength={2} maxLength={120} autoComplete="organization" value={form.org} onChange={set('org')} placeholder="e.g. IIT Delhi, Acme Security" /></label>
              </div>
              {formRegion && (
                <p className="rg-hint rg-region"><span className="rg-region-dot" style={{ background: formRegion.color }} aria-hidden /><span>Region: <b>{formRegion.name}</b> · the top {FINALE_PER_REGION} teams of this region reach the Grand Finale. <Link to={FINALE_PATH} className="rg-region-link">How it works</Link></span></p>
              )}
            </fieldset>

            <fieldset className="rg-set">
              <legend><span>02</span>Captain</legend>
              <div className="rg-two">
                <label className="rg-field">Full name<input className="rg-in" required maxLength={80} autoComplete="name" value={form.name} onChange={set('name')} placeholder="Your name" /></label>
                <label className="rg-field">Email<input className="rg-in" required type="email" maxLength={120} autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
              </div>
              <label className="rg-field">Phone (WhatsApp)<input className="rg-in" type="tel" maxLength={30} autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" /></label>
              <p className="rg-hint">The confirmation and login details go to this email.</p>
            </fieldset>

            <fieldset className="rg-set">
              <legend><span>03</span>Teammates <em>up to 3</em></legend>
              {members.map((m, i) => (
                <div key={i} className="rg-mate">
                  <span className="rg-av" aria-hidden>{(m.name.trim()[0] || String(i + 2)).toUpperCase()}</span>
                  <input className="rg-in" aria-label={`Teammate ${i + 2} name`} maxLength={80} value={m.name} onChange={(e) => setMember(i, 'name', e.target.value)} placeholder={`Teammate ${i + 2} name`} />
                  <input className="rg-in" aria-label={`Teammate ${i + 2} email`} type="email" maxLength={120} value={m.email} onChange={(e) => setMember(i, 'email', e.target.value)} placeholder="Email" />
                  <button type="button" className="rg-x" onClick={() => setMembers((ms) => ms.filter((_, j) => j !== i))} aria-label={`Remove teammate ${i + 2}`}><X size={15} /></button>
                </div>
              ))}
              {members.length < 3 && (
                <button type="button" className="rg-add" onClick={() => setMembers((ms) => [...ms, { name: '', email: '' }])}><Plus size={15} aria-hidden />Add teammate</button>
              )}
              <p className="rg-hint">Playing solo is fine too.</p>
            </fieldset>

            <fieldset className="rg-set">
              <legend><span>04</span>Referral <em>optional</em></legend>
              <label className="rg-field">Referral code
                <span className={`rg-in rg-ref ${inviter ? 'ok' : ''}`}>
                  <input maxLength={20} value={form.ref} onChange={set('ref')} placeholder="e.g. ORBIT7" />
                  {inviter && form.ref === refParam && <b><Check size={13} strokeWidth={3} aria-hidden />Applied</b>}
                </span>
              </label>
              <p className="rg-hint">{refParam ? 'Filled in from your invite link.' : 'Leave it empty if nobody referred you.'}</p>
            </fieldset>

            <label className="rg-agree">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <span>I agree to the <Link to="/terms">rules and terms</Link> and the <Link to="/privacy">privacy policy</Link>. One account per player; shared flags get the team banned.</span>
            </label>

            {error && <p role="alert" className="rg-err">{error}</p>}

            <button type="submit" disabled={busy} className="rg-btn">
              {busy ? <><Loader2 size={18} className="animate-spin" aria-hidden />Registering…</> : <>Register team<ArrowRight size={18} aria-hidden /></>}
            </button>
            <p className="rg-fine">Free to enter. You'll get a referral link right after you register.</p>
          </form>
          </div>
        </section>
      )}
    </div>
  );
};

/** "Already registered? View your boarding pass": captain or teammate email -> their pass. Rate-limited in the database (public.pass_find). */
const FindPass = ({ slug }: { slug: string }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  // ?find=1 (from "Already registered? View your team" links) opens the email box straight away.
  const [open, setOpen] = useState(params.has('find'));
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const find = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) { setMsg('Enter the email you registered with.'); return; }
    setBusy(true);
    const { data, error } = await supabase.rpc('pass_find', { p_event: slug, p_email: email.trim() });
    setBusy(false);
    const r = Array.isArray(data) ? data[0] : null;
    if (error) { setMsg(error.message); return; }
    if (!r) { setMsg("We couldn't find a team with this email. Use the email you or your captain registered with."); return; }
    try { localStorage.setItem(`cyberhx-pass:${slug}`, JSON.stringify({ team: r.team_name, code: r.code })); sessionStorage.setItem(capKey(slug), email.trim()); } catch { /* private mode */ }
    navigate(`/${slug}/pass?code=${encodeURIComponent(r.code)}${r.name ? `&n=${encodeURIComponent(r.name)}` : ''}`);
  };
  return (
    <div className="rg-find">
      {!open ? (
        <button type="button" className="rg-find-open" onClick={() => setOpen(true)}>
          <span><b>Already registered?</b> View your boarding pass</span><ArrowRight size={16} aria-hidden />
        </button>
      ) : (
        <form onSubmit={find} className="rg-find-form" noValidate>
          <label className="rg-field">Your registered email
            <span className="rg-find-row">
              <input className="rg-in" type="email" autoComplete="email" autoFocus maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              <button type="submit" className="rg-btn rg-find-go" disabled={busy}>{busy ? <Loader2 size={17} className="animate-spin" aria-hidden /> : <>View pass<ArrowRight size={16} aria-hidden /></>}</button>
            </span>
          </label>
          {msg && <p role="alert" className="rg-hint" style={{ margin: 0 }}>{msg}</p>}
          <p className="rg-hint" style={{ margin: 0 }}>Captain or teammate email both work.</p>
        </form>
      )}
    </div>
  );
};

/** Dashboard "Your team": who is in the team, and the captain can add players up to 4 (public.team_add_member). */
const TeamRoster = ({ slug, code, captain, roster, onChange }: { slug: string; code: string; captain: string; roster: string[]; onChange: (r: string[]) => void }) => {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(() => { let cap = ''; try { cap = sessionStorage.getItem(capKey(slug)) || ''; } catch { /* private mode */ } return { name: '', email: '', cap }; });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const full = roster.length >= 4;
  // Remove a teammate or delete the team: captain email -> one 6-digit team code by email (valid 1 hour) -> confirm.
  // Asking again while the code is valid sends no new email; we say which inbox to check and until when.
  type Act = { kind: 'remove' | 'delete'; name: string; step: 'warn' | 'ask' | 'code'; otp: string };
  const [rm, setRm] = useState<Act | null>(null);
  const [sent, setSent] = useState<{ masked: string; until: string; reused: boolean } | null>(null);
  const untilText = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const start = (kind: Act['kind'], name = '') => {
    setOpen(false); setMsg(null);
    const fresh = sent && new Date(sent.until) > new Date();
    setRm({ kind, name, step: kind === 'delete' ? 'warn' : fresh ? 'code' : 'ask', otp: '' });
  };
  const askCode = async () => {
    if (!rm) return;
    setMsg(null);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.cap.trim())) { setMsg({ ok: false, text: 'Enter the email the captain registered with.' }); return; }
    setBusy(true);
    const { data, error } = await supabase.rpc('team_code_request', { p_event: slug, p_code: code, p_captain_email: f.cap.trim() });
    setBusy(false);
    const d = data as { masked?: string; expires_at?: string; reused?: boolean } | null;
    if (error || !d?.masked || !d.expires_at) { setMsg({ ok: false, text: error?.message || 'Something went wrong. Please try again.' }); return; }
    try { sessionStorage.setItem(capKey(slug), f.cap.trim()); } catch { /* private mode */ }
    setSent({ masked: d.masked, until: d.expires_at, reused: !!d.reused });
    setRm({ ...rm, step: 'code' });
  };
  const confirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rm) return;
    setMsg(null);
    if (!/^\d{6}$/.test(rm.otp.trim())) { setMsg({ ok: false, text: 'Enter the 6-digit code from the email.' }); return; }
    setBusy(true);
    if (rm.kind === 'delete') {
      const { data, error } = await supabase.rpc('team_delete_confirm', { p_event: slug, p_code: code, p_captain_email: f.cap.trim(), p_otp: rm.otp.trim() });
      setBusy(false);
      if (error) { setMsg({ ok: false, text: error.message }); return; }
      if (data !== true) { setMsg({ ok: false, text: 'That code is not right. Check the email and try again.' }); return; }
      try { localStorage.removeItem(`cyberhx-pass:${slug}`); sessionStorage.removeItem(capKey(slug)); } catch { /* private mode */ }
      window.location.replace(`/${slug}?registrationform&deleted=1`);
      return;
    }
    const { data, error } = await supabase.rpc('team_remove_confirm', { p_event: slug, p_code: code, p_captain_email: f.cap.trim(), p_member: rm.name, p_otp: rm.otp.trim() });
    setBusy(false);
    if (error) { setMsg({ ok: false, text: error.message }); return; }
    if (!Array.isArray(data)) { setMsg({ ok: false, text: 'That code is not right. Check the email and try again.' }); return; }
    onChange((data as string[]).filter(Boolean));
    setMsg({ ok: true, text: `${rm.name} has been removed from your team. The same code works for other changes until ${sent ? untilText(sent.until) : 'it expires'}.` });
    setRm(null);
  };
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (f.name.trim().length < 2) { setMsg({ ok: false, text: "Enter your teammate's full name." }); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) { setMsg({ ok: false, text: "Enter your teammate's email." }); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.cap.trim())) { setMsg({ ok: false, text: 'Enter the email the captain registered with.' }); return; }
    setBusy(true);
    const { data, error } = await supabase.rpc('team_add_member', { p_event: slug, p_code: code, p_captain_email: f.cap.trim(), p_name: f.name.trim(), p_email: f.email.trim() });
    setBusy(false);
    if (error || !Array.isArray(data)) { setMsg({ ok: false, text: error?.message || 'Something went wrong. Please try again.' }); return; }
    try { sessionStorage.setItem(capKey(slug), f.cap.trim()); } catch { /* private mode */ }
    onChange((data as string[]).filter(Boolean));
    setMsg({ ok: true, text: `${f.name.trim()} is now in your team. They can get their own boarding pass with "Already registered?" using their email.` });
    setF((x) => ({ ...x, name: '', email: '' }));
    if (data.length >= 4) setOpen(false);
  };
  return (
    <div className="rg-card rg-team">
      <div className="rg-team-head">
        <div>
          <p className="rg-eyebrow">Your team</p>
          <h2>{roster.length} of 4 players</h2>
        </div>
        {!full && !open && !rm && <button type="button" className="rg-add" onClick={() => setOpen(true)}><Plus size={15} aria-hidden />Add team member</button>}
      </div>
      <ul className="rg-roster">
        {roster.map((p) => (
          <li key={p}><span className="rg-av" style={{ display: 'grid' }}>{p.trim()[0]?.toUpperCase()}</span><b>{p}</b>
            {p === captain ? <em>Captain</em> : (
              <button type="button" className="rg-rm" onClick={() => start('remove', p)} aria-label={`Remove ${p}`}><X size={15} /></button>
            )}
          </li>
        ))}
        {Array.from({ length: Math.max(0, 4 - roster.length) }).map((_, i) => (
          <li key={`e${i}`} className="empty"><span className="rg-av" style={{ display: 'grid' }}><Plus size={14} aria-hidden /></span>Open spot</li>
        ))}
      </ul>
      {rm && (
        <form onSubmit={confirm} className={`rg-team-form ${rm.kind === 'delete' ? 'rg-danger-zone' : ''}`} noValidate>
          <p style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>{rm.kind === 'delete' ? 'Delete your team?' : `Remove ${rm.name} from the team?`}</p>
          {rm.step === 'warn' && (
            <>
              <ul className="rg-warn">
                <li>Your team, its boarding passes and its referral link stop working right away.</li>
                <li>Every player in the team is removed from {`the CTF`}. They can register again in a new team.</li>
                <li>Your place on the referral leaderboard is lost. Teams that joined through your link stay registered.</li>
                <li>This can't be undone.</li>
              </ul>
              <div className="rg-team-actions">
                <button type="button" className="rg-btn rg-danger" onClick={() => setRm({ ...rm, step: sent && new Date(sent.until) > new Date() ? 'code' : 'ask' })}>Yes, delete the team</button>
                <button type="button" className="rg-add" onClick={() => { setRm(null); setMsg(null); }}>Keep my team</button>
              </div>
            </>
          )}
          {rm.step === 'ask' && (
            <>
              <p className="rg-hint" style={{ margin: 0 }}>For safety we email a 6-digit code to the captain. It works for 1 hour, for any change to your team.{rm.kind === 'remove' ? ' Each team can remove players 2 times.' : ''}</p>
              <label className="rg-field">Captain's email<input className="rg-in" type="email" autoComplete="email" maxLength={120} value={f.cap} onChange={(e) => setF({ ...f, cap: e.target.value })} placeholder="The email you registered with" /></label>
              <div className="rg-team-actions">
                <button type="button" className="rg-btn" disabled={busy} onClick={askCode}>{busy ? <Loader2 size={17} className="animate-spin" aria-hidden /> : 'Email me a code'}</button>
                <button type="button" className="rg-add" onClick={() => { setRm(null); setMsg(null); }}>Cancel</button>
              </div>
            </>
          )}
          {rm.step === 'code' && (
            <>
              <p className={sent?.reused ? 'rg-note' : 'rg-hint'} style={{ margin: 0 }}>
                {sent?.reused
                  ? <>We already sent a code to <b>{sent.masked}</b>. Check that email: the code works until <b>{untilText(sent.until)}</b>, so no new email is sent.</>
                  : <>We sent a code to <b>{sent?.masked}</b>. It can take a minute to arrive and works until <b>{sent ? untilText(sent.until) : ''}</b>.</>}
              </p>
              <label className="rg-field">6-digit code<input className="rg-in rg-otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={rm.otp} onChange={(e) => setRm({ ...rm, otp: e.target.value.replace(/\D/g, '') })} placeholder="000000" /></label>
              <div className="rg-team-actions">
                <button type="submit" className="rg-btn rg-danger" disabled={busy}>{busy ? <Loader2 size={17} className="animate-spin" aria-hidden /> : rm.kind === 'delete' ? 'Delete team' : `Remove ${rm.name.split(' ')[0]}`}</button>
                <button type="button" className="rg-add" onClick={() => { setRm(null); setMsg(null); }}>Cancel</button>
              </div>
            </>
          )}
        </form>
      )}
      {open && !full && (
        <form onSubmit={add} className="rg-team-form" noValidate>
          <div className="rg-two">
            <label className="rg-field">Teammate's name<input className="rg-in" maxLength={80} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Full name" /></label>
            <label className="rg-field">Teammate's email<input className="rg-in" type="email" maxLength={120} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="mate@example.com" /></label>
          </div>
          <label className="rg-field">Captain's email (to confirm it's you)<input className="rg-in" type="email" autoComplete="email" maxLength={120} value={f.cap} onChange={(e) => setF({ ...f, cap: e.target.value })} placeholder="The email you registered with" /></label>
          <div className="rg-team-actions">
            <button type="submit" className="rg-btn" disabled={busy}>{busy ? <Loader2 size={17} className="animate-spin" aria-hidden /> : <><Plus size={17} aria-hidden />Add to team</>}</button>
            <button type="button" className="rg-add" onClick={() => { setOpen(false); setMsg(null); }}>Cancel</button>
          </div>
        </form>
      )}
      {msg && <p role={msg.ok ? 'status' : 'alert'} className={msg.ok ? 'rg-ok' : 'rg-err'}>{msg.text}</p>}
      {full && <p className="rg-hint" style={{ margin: 0 }}>Your team is full. Teams can have up to 4 players.</p>}
      {!rm && !open && <button type="button" className="rg-del" onClick={() => start('delete')}>Delete team</button>}
    </div>
  );
};

const Icon = ({ d, fill }: { d: string; fill: string }) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d={d} fill={fill} /></svg>;
const WA = 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.3-.7-2.8-1.2-4.5-4.1-4.7-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4Z';
const LI = 'M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.7 13 12.7 14.3V19h-3V9.5h2.8v1.3h.1c.4-.7 1.4-1.5 2.8-1.5 3 0 3.6 2 3.6 4.6V19Z';
const XX = 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z';

const Success = ({ slug, eventTitle, date, done, openPass = true }: { slug: string; eventTitle: string; date: string; done: Done; openPass?: boolean }) => {
  const link = refLink(slug, done.code);
  const [pass, setPass] = useState(openPass);
  const [attend, setAttend] = useState(false);
  const [roster, setRoster] = useState<string[]>(() => {
    const all = [...new Set([done.captain || done.name, done.name, ...done.players].filter(Boolean))];
    return all;
  });
  const passInfo = useMemo(() => ({ slug, team: done.team, code: done.code, name: done.name, country: done.country, players: roster.filter((p) => p !== done.name), date }), [slug, done, date, roster]);
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState<{ opens: number; teams: number } | null>(null);
  useEffect(() => {
    supabase.rpc('referral_stats', { p_code: done.code }).then(({ data }) => {
      const r = Array.isArray(data) ? data[0] : null;
      if (r) setStats({ opens: Number(r.opens), teams: Number(r.teams) });
    });
  }, [done.code]);

  const text = `We're playing ${eventTitle}, a free space security CTF by CyberHx. The 12-hour qualifier round is on 27 February 2027, 04:30 to 16:30 UTC. Register your team here:`;
  const shares = useMemo(() => [
    { label: 'WhatsApp', cls: 'wa', d: WA, href: `https://wa.me/?text=${encodeURIComponent(`${text} ${link}`)}` },
    { label: 'LinkedIn', cls: 'li', d: LI, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}` },
    { label: 'X', cls: 'xx', d: XX, href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(link)}` },
  ], [text, link]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  return (
    <section className="rg-wrap rg-done">
      <div className="rg-badge" aria-hidden>
        <img src="/leaderboard/frame-gold.png" alt="" width={200} height={179} />
        <span><Check size={46} strokeWidth={3} /></span>
      </div>
      <p className="rg-pill"><span className="rg-dot" />You're in · {eventTitle}</p>
      <h1 className="rg-h1 center">{openPass ? `${done.team} is registered.` : `Welcome back, ${done.team}.`}</h1>
      <p className="rg-sub center">We've emailed a confirmation to the captain, and we'll send the start time and login details before the CTF.</p>

      {pass && <BoardingPassModal info={passInfo} onClose={() => setPass(false)} onAttending={() => { setPass(false); setAttend(true); }} />}
      {attend && <AttendingModal info={passInfo} onClose={() => setAttend(false)} />}
      <button type="button" className="rg-passcta" onClick={() => setPass(true)}>
        <img src="/events/bte-pass-template.jpg" alt="" width={72} height={72} />
        <span><b>Your mission boarding pass</b><small>Verified with a QR code. Save it and post it with #cyberhx</small></span>
        <ArrowRight size={18} aria-hidden />
      </button>
      <button type="button" className="rg-passcta rg-attendcta" onClick={() => setAttend(true)}>
        <img src="/events/attend-thumb.webp" alt="" width={72} height={72} />
        <span><b>Your "I'm attending" photo</b><small>Add your photo to the Beyond the Earth frame for posts and stories</small></span>
        <ArrowRight size={18} aria-hidden />
      </button>

      <TeamRoster slug={slug} code={done.code} captain={done.captain || roster[0]} roster={roster} onChange={setRoster} />

      <div className="rg-card rg-share">
        <div className="rg-share-head">
          <div>
            <p className="rg-eyebrow">Your referral link</p>
            <h2>Bring more teams to the CTF</h2>
            <p>Every team that registers through your link is counted under {done.team} on the referral leaderboard.</p>
          </div>
          <div className="rg-code"><span>Code</span><b>{done.code}</b></div>
        </div>
        <div className="rg-linkrow">
          <label className="rg-in rg-link">
            <span className="sr-only">Your referral link</span>
            <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
          </label>
          <button type="button" onClick={copy} className={`rg-btn rg-copy ${copied ? 'ok' : ''}`}>
            {copied ? <><Check size={17} aria-hidden />Copied</> : <><Copy size={17} aria-hidden />Copy link</>}
          </button>
        </div>
        <div className="rg-socials">
          {shares.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={`rg-soc ${s.cls}`}>
              <Icon d={s.d} fill="currentColor" />Share on {s.label}
            </a>
          ))}
        </div>
        <div className="rg-stats">
          <div><b>{stats?.opens ?? 0}</b><span>link opens</span></div>
          <div><b>{stats?.teams ?? 0}</b><span>teams registered with your link</span></div>
          <Link to={`/${slug}/leaderboard`} className="rg-lb"><Trophy size={16} aria-hidden />See the leaderboard<ArrowRight size={15} aria-hidden /></Link>
        </div>
      </div>

      <div className="rg-follow"><FollowCyberHx /></div>
      <Link to={`/events/${slug}`} className="rg-back">Event details and rules <ArrowRight size={15} aria-hidden /></Link>
    </section>
  );
};

/* Scoped styles. Plain class names (not Tailwind) so the auto light/dark swap leaves this page as designed. */
const CSS = `
.rg{--bg:#ffffff;--ink:#1d1d1f;--mute:#6e6e73;--faint:#86868b;--line:#e8e8ed;--fill:#f5f5f7;--green:#1d1d1f;--lime:#a3e635;
  background:var(--bg);color:var(--ink);min-height:100vh;padding:112px 0 96px;
  font-family:Inter,'Archivo',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.rg *{box-sizing:border-box}
.rg-wrap{max-width:1160px;margin:0 auto;padding:0 20px}
.rg-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:36px;align-items:start}
@media(min-width:1024px){.rg-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:48px}.rg-side{position:sticky;top:104px}}
.rg-side{display:flex;flex-direction:column;gap:16px}
.rg-ticket{position:relative;overflow:hidden;border-radius:28px;padding:0 28px 28px;color:#fff;background:#000;
  box-shadow:0 30px 60px -30px rgba(16,20,28,.55),0 1px 0 rgba(255,255,255,.06) inset}
.rg-cover{position:relative;margin:0 -28px -64px;aspect-ratio:16/10;overflow:hidden}.rg-cover img{width:100%;height:100%;object-fit:cover;object-position:28% 40%;display:block}.rg-cover:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,#000 100%)}
.rg-pill{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:7px 13px;font-size:12.5px;font-weight:600;letter-spacing:.01em;
  background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.18);margin:0;position:relative;backdrop-filter:blur(8px)}
.rg-done .rg-pill{background:#f5f5f7;color:var(--ink);border-color:var(--line)}
.rg-dot{width:7px;height:7px;border-radius:50%;background:#34c759;box-shadow:0 0 0 4px rgba(52,199,89,.2)}
.rg-h1{position:relative;font-size:clamp(40px,6vw,62px);line-height:.98;letter-spacing:-.045em;font-weight:800;margin:18px 0 12px}
.rg-sub{position:relative;font-size:16.5px;line-height:1.55;color:rgba(255,255,255,.66);margin:0;max-width:440px}
.rg-done .rg-sub{color:var(--mute)}
.center{text-align:center;margin-left:auto;margin-right:auto}
.rg-facts{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:1px;margin:26px 0 0;border-radius:18px;overflow:hidden;background:rgba(255,255,255,.08)}
.rg-facts div{background:#0d0d0f;padding:14px 16px}
.rg-facts dt{display:flex;align-items:center;gap:6px;font-size:12.5px;color:rgba(255,255,255,.5)}
.rg-facts dd{margin:5px 0 0;font-size:15px;font-weight:600}
.rg-invite{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:20px;padding:14px 16px;box-shadow:0 8px 24px -16px rgba(0,0,0,.25)}
.rg-invite-ic{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:#1d1d1f;color:#fff}
.rg-invite p{margin:0;font-size:14.5px;line-height:1.4}.rg-invite p span{color:var(--mute);font-size:13px}.rg-invite b{font-weight:700;color:var(--ink)}
.rg-saved{text-decoration:none;color:var(--ink)}.rg-saved img{width:44px;height:44px;border-radius:12px;object-fit:cover;object-position:50% 62%;flex:none;border:1px solid var(--line)}.rg-saved p{flex:1}
.rg-col{display:flex;flex-direction:column;gap:14px;min-width:0}
.rg-find{background:#fff;border:1px solid #ececf0;border-radius:20px;box-shadow:0 8px 24px -18px rgba(0,0,0,.25)}
.rg-find-open{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:15px 20px;border:0;background:transparent;font:inherit;font-size:14.5px;color:var(--mute);cursor:pointer;text-align:left}
.rg-find-open b{color:var(--ink);font-weight:700}.rg-find-open:hover b{text-decoration:underline;text-underline-offset:3px}
.rg-find-form{display:flex;flex-direction:column;gap:8px;padding:16px 18px}
.rg-find-row{display:flex;gap:8px}.rg-find-row .rg-in{flex:1;min-width:0}
.rg-find-row .rg-find-go{width:auto;height:50px;padding:0 18px;font-size:15px;flex:none}
.rg-team{width:100%;margin-top:16px;text-align:left;gap:18px}
.rg-team-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px}
.rg-team-head h2{margin:0;font-size:24px;letter-spacing:-.03em;font-weight:750}
.rg-roster{list-style:none;margin:0;padding:0;display:grid;gap:8px}@media(min-width:640px){.rg-roster{grid-template-columns:1fr 1fr}}
.rg-roster li{display:flex;align-items:center;gap:12px;padding:10px 14px 10px 10px;border-radius:16px;background:var(--fill);font-size:15px}
.rg-roster li b{font-weight:650}.rg-roster li em{margin-left:auto;font-style:normal;font-size:12px;font-weight:700;color:#fff;background:#1d1d1f;border-radius:999px;padding:3px 9px}
.rg-roster li.empty{background:#fff;border:1px dashed #d2d2d7;color:var(--faint)}
.rg-team-form{display:flex;flex-direction:column;gap:14px;padding-top:18px;border-top:1px solid var(--line)}
.rg-team-actions{display:flex;gap:10px;align-items:center}.rg-team-actions .rg-btn{width:auto;padding:0 26px;height:52px}
.rg-rm{margin-left:auto;width:32px;height:32px;border-radius:50%;border:0;background:transparent;color:var(--faint);display:grid;place-items:center;cursor:pointer}.rg-rm:hover{background:#fff1f0;color:#d70015}
.rg-otp{font-size:24px;font-weight:750;letter-spacing:.4em;max-width:260px}
.rg-danger{background:linear-gradient(180deg,#e5484d,#c62a2f)!important}
.rg-del{align-self:flex-start;border:0;background:none;padding:6px 0;font:inherit;font-size:14px;font-weight:600;color:#c62a2f;cursor:pointer}.rg-del:hover{text-decoration:underline;text-underline-offset:3px}
.rg-danger-zone{border-top-color:#ffd4d0}
.rg-warn{margin:0;padding:14px 16px 14px 34px;border-radius:14px;background:#fff1f0;border:1px solid #ffd4d0;color:#7a1a16;font-size:14.5px;line-height:1.55;display:grid;gap:6px}
.rg-note{margin:0;padding:12px 14px;border-radius:14px;background:#fff8e6;border:1px solid #f5dfa6;color:#6b4a00;font-size:14px;line-height:1.5}
.rg-ok{margin:0;border-radius:14px;padding:12px 16px;background:#f2fbf4;border:1px solid #cdeed6;color:#1e6b34;font-size:14px}
.rg-links{display:flex;flex-wrap:wrap;gap:8px 18px;padding:2px 6px}
.rg-links a,.rg-back{display:inline-flex;align-items:center;gap:6px;font-size:14.5px;font-weight:600;color:var(--green);text-decoration:none}
.rg-links a:hover,.rg-back:hover{text-decoration:underline;text-underline-offset:4px}
.rg-card{background:#fff;border:1px solid #ececf0;border-radius:28px;padding:28px 22px;display:flex;flex-direction:column;gap:26px;
  box-shadow:0 1px 2px rgba(0,0,0,.04),0 24px 48px -28px rgba(0,0,0,.18)}
@media(min-width:640px){.rg-card{padding:36px}}
.rg-card-head h2,.rg-share h2{font-size:28px;letter-spacing:-.03em;font-weight:750;margin:0}
.rg-card-head p,.rg-share-head p{margin:6px 0 0;font-size:15px;color:var(--mute);line-height:1.5}
.rg-steps{list-style:none;display:flex;flex-wrap:wrap;gap:6px;margin:18px 0 0;padding:4px;background:var(--fill);border-radius:14px;width:fit-content;max-width:100%}
.rg-steps li{display:flex;align-items:center;gap:7px;padding:7px 11px 7px 8px;border-radius:10px;font-size:13px;font-weight:600;color:var(--faint)}
.rg-steps li span{width:19px;height:19px;border-radius:50%;display:grid;place-items:center;font-size:11px;background:#e3e3e8;color:var(--mute)}
.rg-steps li.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}
.rg-steps li.on span{background:var(--green);color:#fff}
.rg-set{border:0;margin:0;padding:24px 0 0;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:14px;min-width:0}
.rg-set legend{float:left;width:100%;display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700;letter-spacing:-.01em;margin-bottom:2px}
.rg-set legend span{font-size:12px;font-weight:700;color:#fff;background:#1d1d1f;border-radius:8px;padding:3px 7px;font-variant-numeric:tabular-nums}
.rg-set legend em{font-style:normal;font-weight:500;font-size:13px;color:var(--faint)}
.rg-set legend+*{clear:both}
.rg-two{display:grid;gap:14px}@media(min-width:640px){.rg-two{grid-template-columns:1fr 1fr}}
.rg-field{display:flex;flex-direction:column;gap:7px;font-size:13.5px;font-weight:600;color:#3a3a3c;min-width:0}
.rg-in{height:50px;width:100%;border-radius:14px;border:1px solid transparent;background:var(--fill);padding:0 16px;font:inherit;font-size:15.5px;font-weight:450;color:var(--ink);
  transition:background .15s,border-color .15s,box-shadow .15s;outline:none}
.rg-in::placeholder{color:#a1a1a6}
.rg-in:hover{background:#efeff2}
.rg-in:focus,.rg-ref:focus-within{background:#fff;border-color:#1d1d1f;box-shadow:0 0 0 4px rgba(0,0,0,.08)}
.rg-select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%236e6e73' stroke-width='2'%3E%3Cpath d='m2 4 4 4 4-4'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;padding-right:40px}
.rg-hint{margin:-4px 0 0;font-size:13px;color:var(--faint)}
.rg-region-link{font-weight:700;color:inherit;text-decoration:underline;text-underline-offset:3px}
.rg-region{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13.5px;color:var(--ink,#1d1d1f)}.rg-region-dot{width:9px;height:9px;border-radius:50%;flex:none}
.rg-mate{display:grid;grid-template-columns:1fr 44px;gap:8px;align-items:center}
.rg-mate .rg-av{display:none}
.rg-mate .rg-in:nth-of-type(2){grid-column:1}
.rg-mate .rg-x{grid-row:1/span 2;grid-column:2}
@media(min-width:640px){.rg-mate{grid-template-columns:40px 1fr 1.25fr 44px}.rg-mate .rg-av{display:grid}.rg-mate .rg-in:nth-of-type(2){grid-column:auto}.rg-mate .rg-x{grid-row:auto;grid-column:auto}}
.rg-av{width:40px;height:40px;border-radius:50%;place-items:center;font-weight:700;font-size:15px;color:var(--ink);background:#ececf0}
.rg-x{height:44px;width:44px;border-radius:12px;border:0;background:transparent;color:var(--faint);display:grid;place-items:center;cursor:pointer}
.rg-x:hover{background:#fff1f0;color:#d70015}
.rg-add{align-self:flex-start;display:inline-flex;align-items:center;gap:7px;min-height:42px;padding:0 16px;border-radius:999px;border:1px dashed #c7c7cc;background:#fff;font:inherit;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer}
.rg-add:hover{border-color:var(--green);color:var(--green)}
.rg-ref{display:flex;align-items:center;gap:10px}
.rg-ref input{flex:1;min-width:0;border:0;background:transparent;outline:none;font:inherit;font-size:15.5px;font-weight:650;letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}
.rg-ref input::placeholder{text-transform:none;letter-spacing:0;font-weight:450;color:#a1a1a6}
.rg-ref.ok{background:#fff;border-color:#d2d2d7}
.rg-ref b{display:inline-flex;align-items:center;gap:4px;font-size:12.5px;color:#fff;background:var(--green);border-radius:999px;padding:4px 10px}
.rg-agree{display:flex;gap:12px;align-items:flex-start;padding:16px;border-radius:16px;background:var(--fill);font-size:14px;line-height:1.5;color:#3a3a3c;cursor:pointer}
.rg-agree input{margin-top:2px;width:18px;height:18px;accent-color:#1d1d1f;flex:none}
.rg-agree a{color:var(--green);font-weight:600;text-decoration:none}.rg-agree a:hover{text-decoration:underline}
.rg-err{margin:0;border-radius:14px;padding:12px 16px;background:#fff1f0;border:1px solid #ffd4d0;color:#b3261e;font-size:14px}
.rg-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:56px;width:100%;border:0;border-radius:16px;cursor:pointer;
  font:inherit;font-size:16.5px;font-weight:700;letter-spacing:-.01em;color:#fff;background:linear-gradient(180deg,#24282f,#111317);
  box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 12px 24px -12px rgba(17,19,23,.6);transition:transform .12s,box-shadow .2s}
.rg-btn:hover{transform:translateY(-1px);box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 16px 30px -12px rgba(17,19,23,.65)}
.rg-btn:disabled{opacity:.6;transform:none;cursor:default}
.rg-fine{margin:-12px 0 0;text-align:center;font-size:13px;color:var(--faint)}
.rg-done{display:flex;flex-direction:column;align-items:center;max-width:820px}
.rg-badge{position:relative;width:200px;height:179px;margin-bottom:10px}
.rg-badge img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.rg-badge span{position:absolute;left:41px;top:20px;width:116px;height:116px;border-radius:50%;display:grid;place-items:center;color:#fff;
  background:radial-gradient(circle at 35% 30%,#3a3a3c,#000);box-shadow:inset 0 2px 6px rgba(255,255,255,.2)}
.rg-done .rg-h1{color:var(--ink)}
.rg-share{width:100%;margin-top:34px;text-align:left}
.rg-share-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:18px;align-items:flex-start}
.rg-share-head>div:first-child{flex:1 1 320px}
.rg-eyebrow{margin:0 0 6px!important;font-size:12.5px!important;font-weight:700;color:var(--faint)!important;letter-spacing:.06em;text-transform:uppercase}
.rg-code{border-radius:18px;padding:12px 18px;background:linear-gradient(160deg,#fffaf0,#fdf1d6);border:1px solid #f0dcaa;text-align:center;min-width:140px}
.rg-code span{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9a6b12}
.rg-code b{display:block;margin-top:3px;font-size:24px;letter-spacing:.06em;color:#5c3d05}
.rg-linkrow{display:flex;flex-wrap:wrap;gap:10px}
.rg-link{flex:1 1 320px;display:flex;align-items:center;height:56px}
.rg-link input{width:100%;border:0;background:transparent;outline:none;font:inherit;font-size:14.5px;color:var(--ink)}
.rg-copy{width:auto;padding:0 24px;flex:none}
.rg-copy.ok{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px #d2d2d7}
.rg-socials{display:grid;gap:10px}@media(min-width:640px){.rg-socials{grid-template-columns:repeat(3,1fr)}}
.rg-soc{display:flex;align-items:center;justify-content:center;gap:9px;height:50px;border-radius:14px;font-size:14.5px;font-weight:650;text-decoration:none;border:1px solid var(--line);color:var(--ink);background:#fff;transition:transform .12s,box-shadow .2s}
.rg-soc:hover{transform:translateY(-1px);box-shadow:0 10px 20px -14px rgba(0,0,0,.35)}
.rg-soc.wa svg{color:#25D366}.rg-soc.li svg{color:#0A66C2}.rg-soc.xx svg{color:#000}
.rg-stats{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;padding-top:22px;border-top:1px solid var(--line);align-items:end}
.rg-stats b{display:block;font-size:40px;font-weight:800;letter-spacing:-.04em;font-variant-numeric:tabular-nums;line-height:1}
.rg-stats span{font-size:13.5px;color:var(--mute)}
.rg-lb{grid-column:1/-1;margin-top:14px;display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:14px;background:var(--fill);color:var(--ink);font-weight:650;font-size:14.5px;text-decoration:none}
.rg-lb:hover{background:#ececf0}
@media(min-width:640px){.rg-stats{grid-template-columns:auto auto 1fr}.rg-lb{grid-column:auto;margin:0;justify-self:end;padding:0 18px}}
.rg-back{margin-top:22px}
.rg-follow{width:100%;margin-top:16px}.rg-follow .fx{border-radius:24px;padding:22px 24px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 24px 48px -28px rgba(0,0,0,.18)}
.rg-passcta{margin-top:30px;width:100%;display:flex;align-items:center;gap:16px;text-align:left;padding:14px 18px 14px 14px;border-radius:22px;border:0;cursor:pointer;color:#fff;font:inherit;
  background:linear-gradient(160deg,#1c1f26,#0b0c0f);box-shadow:0 20px 40px -24px rgba(0,0,0,.6);transition:transform .15s}
.rg-passcta:hover{transform:translateY(-2px)}
.rg-passcta img{width:72px;height:72px;border-radius:14px;object-fit:cover;object-position:50% 62%;flex:none;background:#fff}
.rg-passcta span{flex:1;display:flex;flex-direction:column;gap:3px}.rg-passcta b{font-size:17px;letter-spacing:-.01em}.rg-passcta small{font-size:13.5px;color:#a1a1a6}
.rg-share{margin-top:16px!important}
.rg-attendcta{margin-top:12px}.rg-attendcta img{object-position:50% 50%}
`;

/** The registered team's dashboard (referral link, stats, boarding pass popup), shown again via "Already registered?". */
export const RegisteredView = ({ slug, done }: { slug: string; done: Done }) => {
  const event = eventBySlug(slug)!;
  return (
    <div className="rg">
      <style>{CSS}</style>
      <Seo title={`${done.team} · ${event.title} | CyberHx`} description={`${done.team} is registered for ${event.title}.`} path={`/${slug}/pass`} noindex />
      <Success slug={slug} eventTitle={event.title} date={event.date} done={done} openPass={false} />
    </div>
  );
};

export default EventSlugRoute;
