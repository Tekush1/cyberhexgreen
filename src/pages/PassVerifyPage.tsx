import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Check, Copy, Loader2, ShieldAlert } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { eventBySlug } from '../data/events';
import { flagUrl } from '../data/countries';
import { Seo } from '../features/seo/Seo';
import { codeFromMissionId, countryCode, flightNo, FollowCyberHx, refUrl } from '../components/events/BoardingPass';
import NotFoundPage from './NotFoundPage';

/* cyberhx.com/<event>/verify?id=BTE27-IND-CODE&n=Name : what the QR on a boarding pass opens.
   Checks the pass with public.pass_verify (supabase/boarding_pass.sql) and shows the holder's referral link. */

type Row = { team_name: string; captain_name: string; players: string[]; country: string; organization: string; registered_at: string };

const PassVerifyPage = () => {
  const { eventSlug = '' } = useParams();
  const [params] = useSearchParams();
  const event = eventBySlug(eventSlug);
  const id = (params.get('id') || '').trim().toUpperCase().slice(0, 40);
  const code = codeFromMissionId(id);
  const wanted = (params.get('n') || '').trim().slice(0, 80);
  const [row, setRow] = useState<Row | null>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'bad'>('loading');
  const [copied, setCopied] = useState(false);
  const [teamNo, setTeamNo] = useState<number | null>(null);

  useEffect(() => {
    if (!code) { setState('bad'); return; }
    supabase.rpc('pass_verify', { p_event: eventSlug, p_code: code }).then(({ data }) => {
      const r = Array.isArray(data) ? (data[0] as Row | undefined) : undefined;
      if (r) { setRow(r); setState('ok'); } else setState('bad');
    });
    supabase.rpc('pass_team_no', { p_event: eventSlug, p_code: code }).then(({ data }) => setTeamNo(typeof data === 'number' ? data : null));
  }, [eventSlug, code]);

  if (!event) return <NotFoundPage />;
  const players = row?.players || [];
  // The pass names one player (?n=). If that player was removed from the team, say so instead of verifying.
  const named = wanted ? players.find((p) => p.toLowerCase() === wanted.toLowerCase()) : undefined;
  const removed = !!(row && wanted && !named);
  const holder = named || row?.captain_name || '';
  const link = refUrl(eventSlug, code);
  const iso = row ? countryCode(row.country) : '';
  const copy = async () => { try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* blocked */ } };

  return (
    <div className="pv">
      <style>{CSS}</style>
      <Seo title={`Verify boarding pass · ${event.title} | CyberHx`} description={`Check a ${event.title} mission boarding pass.`} path={`/${eventSlug}/verify`} noindex />
      <section className="pv-wrap">
        {state === 'loading' && <p className="pv-load"><Loader2 size={22} className="animate-spin" aria-hidden />Checking the pass…</p>}

        {state === 'bad' && (
          <div className="pv-card center">
            <span className="pv-ic bad"><ShieldAlert size={30} aria-hidden /></span>
            <h1>We couldn't verify this pass.</h1>
            <p className="pv-sub">The mission ID {id ? <b>{id}</b> : ''} doesn't match a registered team for {event.title}.</p>
            <Link to={`/${eventSlug}?registrationform`} className="pv-btn">Register a team<ArrowRight size={17} aria-hidden /></Link>
          </div>
        )}

        {state === 'ok' && row && removed && (
          <div className="pv-card center">
            <span className="pv-ic warn"><ShieldAlert size={30} aria-hidden /></span>
            <h1>This pass is no longer valid.</h1>
            <p className="pv-sub"><b>{wanted}</b> is not in the team <b>{row.team_name}</b> anymore. Ask the team captain for help.</p>
            <Link to={`/${eventSlug}?registrationform`} className="pv-btn">Register a team<ArrowRight size={17} aria-hidden /></Link>
          </div>
        )}

        {state === 'ok' && row && !removed && (
          <>
            <div className="pv-card">
              <div className="pv-top">
                <span className="pv-badge"><BadgeCheck size={16} aria-hidden />Verified participant</span>
                <span className="pv-id">{id}</span>
              </div>
              <h1>{holder}</h1>
              <p className="pv-sub">is registered for <b>{event.title}</b>, the CyberHx International Cybersecurity Space Challenge.</p>
              <dl className="pv-grid">
                <div><dt>Team</dt><dd>{row.team_name}</dd></div>
                <div><dt>Country</dt><dd>{flagUrl(iso) && <img src={flagUrl(iso)} alt="" width={22} height={15} />}{row.country || '—'}</dd></div>
                <div><dt>College / organisation</dt><dd>{row.organization || '—'}</dd></div>
                <div><dt>Mission date</dt><dd>{event.date}</dd></div>
                <div><dt>Flight</dt><dd>{teamNo ? flightNo(teamNo) : '—'}</dd></div>
                <div><dt>Players</dt><dd>{players.length} of 4</dd></div>
              </dl>
            </div>

            <div className="pv-card pv-ref">
              <p className="pv-eyebrow">Join {holder.split(' ')[0]}'s mission</p>
              <h2>Register your own team</h2>
              <p className="pv-sub">Free to enter, 1 to 4 players. Registering through this link counts toward {row.team_name} on the referral leaderboard.</p>
              <div className="pv-link"><span>{link}</span><button type="button" onClick={copy}>{copied ? <><Check size={14} aria-hidden />Copied</> : <><Copy size={14} aria-hidden />Copy</>}</button></div>
              <a href={link} className="pv-btn">Register with this link<ArrowRight size={17} aria-hidden /></a>
            </div>
            <FollowCyberHx />
          </>
        )}
      </section>
    </div>
  );
};

const CSS = `
.pv{background:#fff;color:#1d1d1f;min-height:100vh;padding:120px 0 90px;font-family:Inter,'Archivo',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.pv-wrap{max-width:640px;margin:0 auto;padding:0 18px;display:flex;flex-direction:column;gap:16px}
.pv-load{display:flex;gap:10px;align-items:center;justify-content:center;color:#6e6e73}
.pv-card{background:#fff;border:1px solid #ececf0;border-radius:28px;padding:28px 24px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 24px 48px -28px rgba(0,0,0,.18)}
@media(min-width:640px){.pv-card{padding:36px}}
.pv-card.center{text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}
.pv-ic{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;margin-bottom:8px}.pv-ic.bad{background:#fff1f0;color:#d70015}.pv-ic.warn{background:#fff8e6;color:#b25e00}
.pv-top{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center}
.pv-badge{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:7px 13px;background:#1d1d1f;color:#fff;font-size:13px;font-weight:650}
.pv-badge svg{color:#34c759}
.pv-id{font-size:13px;font-weight:700;letter-spacing:.04em;color:#6e6e73;background:#f5f5f7;border-radius:999px;padding:6px 12px}
.pv h1{margin:20px 0 6px;font-size:clamp(34px,7vw,52px);line-height:1;letter-spacing:-.045em;font-weight:800}
.pv-card.center h1{font-size:30px;margin:0}
.pv h2{margin:4px 0 6px;font-size:24px;letter-spacing:-.03em;font-weight:750}
.pv-sub{margin:0;font-size:15.5px;line-height:1.55;color:#6e6e73}.pv-sub b{color:#1d1d1f}
.pv-grid{display:grid;grid-template-columns:1fr 1fr;gap:1px;margin:24px 0 0;background:#ececf0;border-radius:18px;overflow:hidden;border:1px solid #ececf0}
.pv-grid div{background:#fff;padding:14px 16px}
.pv-grid dt{font-size:12.5px;color:#86868b}.pv-grid dd{margin:4px 0 0;font-size:15px;font-weight:650;display:flex;align-items:center;gap:8px}
.pv-grid img{border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.08)}
.pv-eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
.pv-link{display:flex;align-items:center;gap:10px;margin:18px 0 14px;padding:10px 10px 10px 16px;border-radius:14px;background:#f5f5f7;font-size:13.5px}
.pv-link span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pv-link button{display:inline-flex;align-items:center;gap:5px;border:0;background:#fff;border-radius:999px;padding:7px 12px;font:inherit;font-size:12.5px;font-weight:650;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.08);color:#1d1d1f}
.pv-btn{display:flex;align-items:center;justify-content:center;gap:8px;height:54px;border-radius:16px;color:#fff;text-decoration:none;font-weight:700;font-size:16px;
  background:linear-gradient(180deg,#24282f,#111317);box-shadow:0 12px 24px -12px rgba(17,19,23,.6);margin-top:14px;padding:0 26px}
`;

export default PassVerifyPage;
