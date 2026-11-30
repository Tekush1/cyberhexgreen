import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { eventBySlug } from '../data/events';
import { countryName, flagUrl } from '../data/countries';
import { Seo } from '../features/seo/Seo';
import NotFoundPage from './NotFoundPage';
import { countryCode } from '../components/events/BoardingPass';
import { COMMUNITY, COMMUNITY_COLLEGES, COMMUNITY_COUNTRIES } from '../data/communityStats';

/* cyberhx.com/<event>/leaderboard — the referral honour roll (design C, "Minimal").
   Worked out live from registrations (public.leaderboard_auto, supabase/leaderboard_auto.sql), plus any rows
   added by hand in Admin -> Leaderboard (tables leaderboard_people, leaderboard_unis); a hand-added row wins
   when the name matches.
   Colours are inline on purpose: this page keeps its own light look in both site themes. */

export const LEADERBOARD_EVENTS = ['beyond-the-earth'];
const key = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

/* "Where the hackers are": past CyberHx CTF players (src/data/communityStats.ts) + live registrations + hand-added rows,
   summed per university. Clean-up: our own test entries and "Other"-type answers are left out, and campuses
   ("National Forensic Sciences University, Chennai") count towards their university. */
const MULTI_CAMPUS = ['indian institute of technology', 'indian institute of information technology', 'national institute of technology', 'amity university', 'amrita vishwa vidyapeetham', 'vellore institute of technology', 'symbiosis institute of technology', 'manipal institute of technology', 'birla institute of technology'];
const NOT_A_COLLEGE = /^(|-+|na|n\/a|nan|nil|none|no|other.*|self|independent|individual|freelancer?|student|home|college|university|school|unemployed|cyberhx|cyber ?hx.*)$/i;
const uniClean = (raw: string) => {
  const parts = raw.replace(/\s+/g, ' ').trim().split(',').map((x) => x.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim().replace(/^[ .-]+|[ .-]+$/g, ''));
  return MULTI_CAMPUS.includes(parts[0].toLowerCase()) && parts[1] ? `${parts[0]}, ${parts[1]}` : parts[0];
};
const uniKey = (raw: string) => uniClean(raw).toLowerCase().replace(/[^a-z0-9]/g, '').replace('forensicsciences', 'forensicscience');

type Person = { id: string; kind: 'student' | 'faculty'; name: string; institution: string; country: string; all_time: number; this_week: number };
type Uni = { id: string; name: string; country: string; hackers: number; teams: number };

const C = { bg: '#fbfbfd', ink: '#1d1d1f', mute: '#6e6e73', faint: '#86868b', line: '#f0f0f3', card: '#ffffff', green: '#3f6212', up: '#248a3d' };
const PLACES = [
  { label: '1st', frame: '/leaderboard/frame-gold.png', bg: '#fbefcf', fg: '#8a6110' },
  { label: '2nd', frame: '/leaderboard/frame-silver.png', bg: '#eceef2', fg: '#4b5160' },
  { label: '3rd', frame: '/leaderboard/frame-bronze.png', bg: '#f6e3d3', fg: '#8a4b1c' },
];
const card: CSSProperties = { background: C.card, borderRadius: 28, boxShadow: '0 20px 60px -30px rgba(0,0,0,0.25)' };
const initials = (n: string) => n.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, '').split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const abbr = (n: string) => (n.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join('').slice(0, 3) || n.slice(0, 2)).toUpperCase();

const Flag = ({ code, w = 22 }: { code: string; w?: number }) => {
  const src = flagUrl(code);
  return src ? <img src={src} alt="" width={w} height={Math.round((w * 2) / 3)} style={{ borderRadius: 3, objectFit: 'cover', boxShadow: '0 0 0 1px rgba(0,0,0,0.06)' }} /> : null;
};

const Segmented = <T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) => (
  <div role="group" aria-label={label} style={{ display: 'flex', padding: 4, borderRadius: 999, background: '#ececf0' }}>
    {options.map(([v, l]) => (
      <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}
        style={{ minHeight: 40, padding: '0 20px', border: 0, borderRadius: 999, cursor: 'pointer', font: 'inherit', fontSize: 15,
          fontWeight: value === v ? 600 : 500, color: value === v ? C.ink : C.mute, background: value === v ? '#ffffff' : 'transparent',
          boxShadow: value === v ? '0 1px 3px rgba(0,0,0,0.12)' : 'none' }}>{l}</button>
    ))}
  </div>
);

export default function EventLeaderboardPage() {
  const { eventSlug = '' } = useParams();
  const event = eventBySlug(eventSlug);
  const [people, setPeople] = useState<Person[]>([]);
  const [unis, setUnis] = useState<Uni[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [live, setLive] = useState(0);
  const [kind, setKind] = useState<'student' | 'faculty'>('student');
  const [period, setPeriod] = useState<'week' | 'all'>('all');

  useEffect(() => {
    if (!LEADERBOARD_EVENTS.includes(eventSlug)) return;
    Promise.all([
      supabase.from('leaderboard_people').select('id,kind,name,institution,country,all_time,this_week').eq('event_slug', eventSlug),
      supabase.from('leaderboard_unis').select('id,name,country,hackers,teams').eq('event_slug', eventSlug),
      supabase.rpc('leaderboard_auto', { p_event: eventSlug }),
    ]).then(([p, u, a]) => {
      const manualP = (p.data as Person[]) || [];
      const manualU = (u.data as Uni[]) || [];
      const auto = (a.data || {}) as { people?: Person[]; unis?: Uni[] };
      // Live rows store country names; the page uses ISO codes for flags.
      const autoP = (auto.people || []).map((x) => ({ ...x, country: countryCode(x.country) || x.country }));
      const autoU = (auto.unis || []).map((x) => ({ ...x, country: countryCode(x.country) || x.country }));
      const takenP = new Set(manualP.map((x) => `${x.kind}:${key(x.name)}`));
      setPeople([...manualP, ...autoP.filter((x) => !takenP.has(`${x.kind}:${key(x.name)}`))]);
      // Sum past players, live registrations and hand-added rows per university.
      const byUni = new Map<string, Uni>();
      const add = (u: { name: string; country: string; hackers: number; teams: number }) => {
        if (NOT_A_COLLEGE.test(uniClean(u.name)) || uniClean(u.name).length < 3) return;
        const k = uniKey(u.name);
        const was = byUni.get(k);
        if (was) { was.hackers += u.hackers; was.teams += u.teams; } else byUni.set(k, { id: k, name: uniClean(u.name), country: u.country || 'IN', hackers: u.hackers, teams: u.teams });
      };
      [...COMMUNITY_COLLEGES, ...manualU, ...autoU].forEach(add);
      setLive(autoU.reduce((n, u) => n + u.hackers, 0));
      setUnis([...byUni.values()].sort((a, b) => b.hackers - a.hackers || b.teams - a.teams).slice(0, 20));
      setLoaded(true);
    });
  }, [eventSlug]);

  const ranked = useMemo(() => {
    const score = (p: Person) => (period === 'week' ? p.this_week : p.all_time);
    return people.filter((p) => p.kind === kind).sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name))
      .map((p, i) => ({ ...p, rank: i + 1, score: score(p) }));
  }, [people, kind, period]);

  if (!event || !LEADERBOARD_EVENTS.includes(eventSlug)) return <NotFoundPage />;
  const top = ranked.slice(0, 3);
  const rest = ranked.slice(3);
  const umax = Math.max(1, ...unis.map((u) => u.hackers));
  const who = kind === 'student' ? 'Student' : 'Faculty';

  return (
    <div style={{ background: C.bg, color: C.ink, minHeight: '100vh', fontFamily: "Inter, 'Archivo', system-ui, sans-serif" }}>
      <Seo title={`Referral Leaderboard · ${event.title} | CyberHx`} description={`The students and faculty bringing teams to ${event.title}, and the universities with the most hackers.`} path={`/${eventSlug}/leaderboard`} image={event.ogImage ? `https://cyberhx.com${event.ogImage}` : undefined} />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '120px 20px 96px', display: 'flex', flexDirection: 'column', gap: 48 }}>
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}>
          <img src="/leaderboard/frame-gold.png" alt="" width={84} height={75} />
          <p style={{ margin: 0, fontSize: 17, fontWeight: 600, color: C.green }}>{event.title}</p>
          <h1 style={{ margin: 0, fontSize: 'clamp(44px, 7vw, 88px)', lineHeight: 1, fontWeight: 800, letterSpacing: '-0.045em' }}>The people behind<br />the teams.</h1>
          <p style={{ margin: 0, maxWidth: 620, fontSize: 'clamp(17px, 2vw, 21px)', lineHeight: 1.5, color: C.mute }}>Students and faculty from around the world, ranked by the teams they brought to the competition.</p>
          <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
            <Segmented label="Board" value={kind} onChange={setKind} options={[['student', 'Students'], ['faculty', 'Faculty']]} />
            <Segmented label="Period" value={period} onChange={setPeriod} options={[['week', 'This week'], ['all', 'All time']]} />
          </div>
        </header>

        {!loaded ? (
          <p style={{ textAlign: 'center', color: C.faint }}>Loading the leaderboard…</p>
        ) : ranked.length === 0 ? (
          <div style={{ ...card, padding: 40, textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>The {who.toLowerCase()} board opens soon.</p>
            <p style={{ margin: '8px 0 0', color: C.mute }}>The first standings will appear here once referrals start coming in.</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
              {top.map((p, i) => (
                <div key={p.id} style={{ ...card, padding: '36px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10 }}>
                  <span style={{ position: 'relative', display: 'block', width: 200, height: 179 }}>
                    <span style={{ position: 'absolute', left: 41, top: 20, width: 116, height: 116, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(145deg, #2c313d, #111318)', color: '#ffffff', fontSize: 38, fontWeight: 700, letterSpacing: '-0.02em' }}>{initials(p.name)}</span>
                    <img src={PLACES[i].frame} alt="" width={200} height={179} style={{ position: 'absolute', inset: 0, objectFit: 'contain' }} />
                  </span>
                  <span style={{ padding: '4px 14px', borderRadius: 999, background: PLACES[i].bg, color: PLACES[i].fg, fontSize: 13, fontWeight: 700, letterSpacing: '0.04em' }}>{PLACES[i].label}</span>
                  <p style={{ margin: '6px 0 0', fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{p.name}</p>
                  <p style={{ margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 16, color: C.mute }}><Flag code={p.country} />{p.institution || countryName(p.country)}</p>
                  <p style={{ margin: '14px 0 0', fontSize: 72, lineHeight: 1, fontWeight: 800, letterSpacing: '-0.04em' }}>{p.score}</p>
                  <p style={{ margin: 0, fontSize: 15, color: C.mute }}>
                    teams referred{period === 'all' && p.this_week > 0 ? <> · <span style={{ color: C.up, fontWeight: 600 }}>+{p.this_week} this week</span></> : period === 'week' ? ' this week' : ''}
                  </p>
                </div>
              ))}
            </div>

            {rest.length > 0 && (
              <div style={{ ...card, padding: '8px clamp(16px, 3vw, 32px)', overflowX: 'auto' }}>
                <table style={{ width: '100%', minWidth: 640, borderCollapse: 'collapse' }}>
                  <caption style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{who} referrers, {period === 'week' ? 'this week' : 'all time'}</caption>
                  <tbody>
                    {rest.map((p) => (
                      <tr key={p.id} style={{ borderBottom: `1px solid ${C.line}` }}>
                        <td style={{ padding: '18px 0', width: 48, fontSize: 17, fontWeight: 600, color: C.faint }}>{p.rank}</td>
                        <td style={{ padding: '18px 12px', width: 56 }}>
                          <span style={{ display: 'inline-flex', width: 44, height: 44, borderRadius: '50%', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, background: C.line }}>{initials(p.name)}</span>
                        </td>
                        <td style={{ padding: '18px 12px' }}>
                          <span style={{ display: 'block', fontSize: 18, fontWeight: 600 }}>{p.name}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: C.faint }}><Flag code={p.country} w={18} />{countryName(p.country)}</span>
                        </td>
                        <td style={{ padding: '18px 12px', fontSize: 16, color: C.mute }}>{p.institution}</td>
                        <td style={{ padding: '18px 0', textAlign: 'right', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>{p.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {loaded && (
          <section aria-labelledby="world-h" style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12 }}>
              <p style={{ margin: 0, fontSize: 17, fontWeight: 600, color: C.green }}>Worldwide</p>
              <h2 id="world-h" style={{ margin: 0, fontSize: 'clamp(38px, 5vw, 64px)', lineHeight: 1, fontWeight: 800, letterSpacing: '-0.04em' }}>Hackers from {COMMUNITY.countries} countries.</h2>
              <p style={{ margin: 0, maxWidth: 660, fontSize: 'clamp(17px, 2vw, 20px)', lineHeight: 1.5, color: C.mute }}>Everyone who has played a CyberHx CTF so far, plus every team registering for {event.title}.</p>
            </div>
            <dl style={{ ...card, margin: 0, padding: '24px clamp(16px, 3vw, 32px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 20 }}>
              {[
                [`${(COMMUNITY.hackers + live).toLocaleString('en-IN')}`, 'hackers'],
                [String(COMMUNITY.countries), 'countries'],
                [COMMUNITY.teams.toLocaleString('en-IN'), 'teams'],
                [COMMUNITY.colleges.toLocaleString('en-IN'), 'colleges and companies'],
              ].map(([n, l]) => (
                <div key={l} style={{ display: 'flex', flexDirection: 'column-reverse' }}><dt style={{ fontSize: 14, color: C.mute }}>{l}</dt><dd style={{ margin: '0 0 2px', fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.04em' }}>{n}</dd></div>
              ))}
            </dl>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', gap: 14 }}>
              {COMMUNITY_COUNTRIES.slice(0, 12).map((c, i) => (
                <li key={c.code} style={{ ...card, borderRadius: 22, padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
                  <img src={flagUrl(c.code)} alt="" width={44} height={30} loading="lazy" style={{ width: 44, height: 30, objectFit: 'cover', borderRadius: 5, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)', flex: 'none' }} />
                  <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</span>
                    <span style={{ fontSize: 14, color: C.mute }}>{c.players.toLocaleString('en-IN')} hackers</span>
                  </span>
                  <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 700, color: C.faint }}>#{i + 1}</span>
                </li>
              ))}
            </ol>
            <div style={{ ...card, padding: '22px clamp(16px, 3vw, 28px)' }}>
              <p style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700 }}>And {COMMUNITY_COUNTRIES.length - 12} more countries</p>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {COMMUNITY_COUNTRIES.slice(12).map((c) => (
                  <li key={c.code} title={`${c.name}: ${c.players} hackers`} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 12px', borderRadius: 999, background: '#f5f5f7', fontSize: 14 }}>
                    <img src={flagUrl(c.code)} alt="" width={20} height={14} loading="lazy" style={{ width: 20, height: 14, objectFit: 'cover', borderRadius: 3, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }} />{c.name}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {loaded && unis.length >= 3 && (
          <section aria-labelledby="unis-h" style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12 }}>
              <p style={{ margin: 0, fontSize: 17, fontWeight: 600, color: C.green }}>Institutions</p>
              <h2 id="unis-h" style={{ margin: 0, fontSize: 'clamp(38px, 5vw, 64px)', lineHeight: 1, fontWeight: 800, letterSpacing: '-0.04em' }}>Where the hackers are.</h2>
              <p style={{ margin: 0, maxWidth: 660, fontSize: 'clamp(17px, 2vw, 20px)', lineHeight: 1.5, color: C.mute }}>Universities ranked by their players across CyberHx CTFs, including everyone registered for {event.title}.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
              {unis.slice(0, 3).map((u, i) => (
                <div key={u.id} style={{ ...card, padding: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ display: 'inline-flex', width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', background: C.ink, color: '#ffffff', fontSize: 20, fontWeight: 800 }}>{abbr(u.name)}</span>
                    <span style={{ padding: '4px 14px', borderRadius: 999, background: PLACES[i].bg, color: PLACES[i].fg, fontSize: 13, fontWeight: 700 }}>{PLACES[i].label}</span>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>{u.name}</p>
                  <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, color: C.mute }}><Flag code={u.country} />{countryName(u.country)}</p>
                  <div style={{ display: 'flex', gap: 28, marginTop: 12 }}>
                    <div><p style={{ margin: 0, fontSize: 56, lineHeight: 1, fontWeight: 800, letterSpacing: '-0.04em' }}>{u.hackers}</p><p style={{ margin: '4px 0 0', fontSize: 14, color: C.mute }}>hackers</p></div>
                    <div><p style={{ margin: 0, fontSize: 56, lineHeight: 1, fontWeight: 800, letterSpacing: '-0.04em', color: '#aeaeb2' }}>{u.teams}</p><p style={{ margin: '4px 0 0', fontSize: 14, color: C.mute }}>teams</p></div>
                  </div>
                </div>
              ))}
            </div>
            {unis.length > 3 && (
              <div style={{ ...card, padding: '8px clamp(16px, 3vw, 32px)', overflowX: 'auto' }}>
                <table style={{ width: '100%', minWidth: 640, borderCollapse: 'collapse' }}>
                  <caption style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Universities by registered hackers</caption>
                  <tbody>
                    {unis.slice(3).map((u, i) => (
                      <tr key={u.id} style={{ borderBottom: `1px solid ${C.line}` }}>
                        <td style={{ padding: '18px 0', width: 48, fontSize: 17, fontWeight: 600, color: C.faint }}>{i + 4}</td>
                        <td style={{ padding: '18px 12px', fontSize: 18, fontWeight: 600 }}>{u.name}</td>
                        <td style={{ padding: '18px 12px', whiteSpace: 'nowrap' }}><span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, color: C.mute }}><Flag code={u.country} w={20} />{countryName(u.country)}</span></td>
                        <td style={{ padding: '18px 12px', width: '28%' }} aria-hidden="true">
                          <span style={{ display: 'block', height: 8, borderRadius: 4, background: C.line, overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: `${Math.round((u.hackers / umax) * 100)}%`, background: C.ink, borderRadius: 4 }} /></span>
                        </td>
                        <td style={{ padding: '18px 0', textAlign: 'right', fontSize: 22, fontWeight: 700 }}>{u.hackers}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        <div style={{ ...card, padding: 32, display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ maxWidth: 640 }}>
            <p style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Represent your institution.</p>
            <p style={{ margin: '6px 0 0', fontSize: 16, lineHeight: 1.5, color: C.mute }}>Register your team, then share your referral link. Every team that joins through it counts towards your place on this board.</p>
          </div>
          <Link to={`/${eventSlug}?registrationform`} style={{ textDecoration: 'none', background: C.ink, color: '#ffffff', fontWeight: 700, padding: '15px 24px', borderRadius: 999 }}>Register a team</Link>
        </div>
      </div>
    </div>
  );
}
