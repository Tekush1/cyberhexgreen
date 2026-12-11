import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';

/* Events page: Null Origin: Beyond the Earth 2027 registration banner. Plain class names with a scoped
   <style>, so the automatic light theme leaves the dark card as designed. */

const REG = '/beyond-the-earth?registrationform';

export const MissionBanner = ({ className = '', asH1 = false, secondary = { to: '/events/beyond-the-earth', label: 'Event details' } }: { className?: string; asH1?: boolean; secondary?: { to: string; label: string } }) => {
  const H = asH1 ? 'h1' : 'h2';
  return (
  <section aria-labelledby="mb-h" className={`mb ${className}`}>
    <style>{CSS}</style>
    <div className="mb-card">
      <img className="mb-img" src="/events/bte-astronaut.jpg" alt="" width={1672} height={941} loading={asH1 ? 'eager' : 'lazy'} />
      <div className="mb-fade" aria-hidden />
      <div className="mb-body">
        <p className="mb-pill"><span className="mb-dot" />Registrations open · Free to play</p>
        <p className="mb-kicker">Null Origin</p>
        <H id="mb-h" className="mb-h">Beyond the Earth <span>2027</span></H>
        <p className="mb-sub">The CyberHx International Cybersecurity Space Challenge. A 12-hour qualifier round, 04:30 to 16:30 UTC: SATCOM, RF & SDR, orbital mechanics and GNSS, plus pwn, web, reverse engineering, crypto, forensics and OSINT.</p>
        <ul className="mb-facts">
          <li><b>27 Feb 2027</b><span>Mission date</span></li>
          <li><b>12 hours</b><span>Qualifier round, 04:30–16:30 UTC</span></li>
          <li><b>1 to 4</b><span>Players a team</span></li>
          <li><b>Worldwide</b><span>Any country</span></li>
        </ul>
        <div className="mb-cta">
          <Link to={REG} className="mb-btn">Register your team <ArrowRight size={18} aria-hidden /></Link>
          <Link to={secondary.to} className="mb-btn ghost">{secondary.label}</Link>
        </div>
        <div className="mb-perks">
          <Link to={REG} className="mb-perk">
            <img src="/events/bte-pass-template.jpg" alt="" width={56} height={56} loading="lazy" />
            <span><b>Your own boarding pass</b><small>Every player gets a verified mission pass to share</small></span>
          </Link>
          <Link to="/beyond-the-earth/leaderboard" className="mb-perk">
            <span className="mb-perk-ic"><Trophy size={22} aria-hidden /></span>
            <span><b>Referral leaderboard</b><small>Bring teams in and climb the board</small></span>
          </Link>
        </div>
      </div>
    </div>
  </section>
  );
};

const CSS = `
.mb{padding:56px 16px 24px;background:transparent}.mb.bare{padding:0}
.mb-card{position:relative;max-width:1240px;margin:0 auto;border-radius:32px;overflow:hidden;background:#000;color:#fff;isolation:isolate;
  box-shadow:0 40px 90px -40px rgba(0,0,0,.6);font-family:Inter,'Archivo',system-ui,sans-serif}
.mb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:20% 40%;z-index:-2}
.mb-fade{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,.15) 0,rgba(0,0,0,.55) 38%,#000 70%)}
@media(min-width:900px){.mb-img{width:64%;object-position:30% 45%}.mb-fade{background:linear-gradient(90deg,rgba(0,0,0,0) 0,rgba(0,0,0,0) 32%,#000 56%)}}
.mb-body{padding:220px 22px 26px;max-width:640px;margin-left:auto}
@media(min-width:900px){.mb-body{padding:64px 56px 52px 0;width:56%;max-width:none}}
.mb-pill{display:inline-flex;align-items:center;gap:8px;margin:0;border-radius:999px;padding:7px 13px;font-size:12.5px;font-weight:600;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(8px)}
.mb-dot{width:7px;height:7px;border-radius:50%;background:#34c759;box-shadow:0 0 0 4px rgba(52,199,89,.22);animation:mbP 2s infinite}
@keyframes mbP{50%{box-shadow:0 0 0 7px rgba(52,199,89,0)}}
.mb-kicker{margin:22px 0 0;font-size:13px;font-weight:700;letter-spacing:.42em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.mb-h{margin:8px 0 0;font-size:clamp(40px,6vw,72px);line-height:.95;letter-spacing:-.045em;font-weight:800}
.mb-h span{color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.85)}
.mb-sub{margin:16px 0 0;font-size:16.5px;line-height:1.6;color:rgba(255,255,255,.66);max-width:540px}
.mb-facts{list-style:none;padding:0;margin:24px 0 0;display:grid;grid-template-columns:repeat(2,1fr);gap:1px;border-radius:18px;overflow:hidden;background:rgba(255,255,255,.1);max-width:560px}
@media(min-width:640px){.mb-facts{grid-template-columns:repeat(4,1fr)}}
.mb-facts li{background:rgba(13,13,15,.92);padding:13px 15px}.mb-facts b{display:block;font-size:15.5px}.mb-facts span{font-size:12.5px;color:rgba(255,255,255,.5)}
.mb-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.mb-btn{display:inline-flex;align-items:center;gap:8px;height:54px;padding:0 26px;border-radius:16px;background:#fff;color:#111;font-weight:700;font-size:16px;text-decoration:none;transition:transform .12s,box-shadow .2s;box-shadow:0 12px 30px -12px rgba(255,255,255,.35)}
.mb-btn:hover{transform:translateY(-1px)}
.mb-btn.ghost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.25);box-shadow:none}.mb-btn.ghost:hover{background:rgba(255,255,255,.08)}
.mb-perks{display:grid;gap:10px;margin-top:22px;max-width:560px}@media(min-width:640px){.mb-perks{grid-template-columns:1fr 1fr}}
.mb-perk{display:flex;align-items:center;gap:12px;padding:10px 14px 10px 10px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#fff;text-decoration:none;transition:background .15s}
.mb-perk:hover{background:rgba(255,255,255,.1)}
.mb-perk img{width:56px;height:56px;border-radius:12px;object-fit:cover;object-position:50% 62%;background:#fff;flex:none}
.mb-perk-ic{width:56px;height:56px;border-radius:12px;display:grid;place-items:center;flex:none;color:#f5c542;background:linear-gradient(160deg,#2a2410,#14120a)}
.mb-perk span{display:flex;flex-direction:column;gap:2px;min-width:0}.mb-perk b{display:flex;align-items:center;gap:6px;font-size:14.5px}.mb-perk small{font-size:12.5px;color:rgba(255,255,255,.55)}
`;

export default MissionBanner;
