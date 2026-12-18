import { ArrowRight, Check, GraduationCap } from 'lucide-react';

/* Hero art for /campus-partners: the deal as two cards (what the college gives, what it gets) and a
   "Campus Partner" badge. Generic labels only, no real college or player. Scoped CSS, decorative. */

const GIVES = ['Official notice to students', 'A faculty or club coordinator', 'One social post'];
const GETS = ['Logo on the event page', 'Campus leaderboard', 'Pentest Lab voucher'];

export const CampusArt = () => (
  <div className="ka" aria-hidden="true">
    <style>{CSS}</style>
    <div className="ka-card ka-give">
      <span className="ka-h">Your college gives</span>
      {GIVES.map((g) => <span key={g} className="ka-row"><Check size={14} strokeWidth={3} />{g}</span>)}
    </div>
    <span className="ka-arrow"><ArrowRight size={18} strokeWidth={2.6} /></span>
    <div className="ka-card ka-get">
      <span className="ka-h">Your college gets</span>
      {GETS.map((g) => <span key={g} className="ka-row"><Check size={14} strokeWidth={3} />{g}</span>)}
    </div>
    <div className="ka-badge"><span className="ka-ic"><GraduationCap size={18} strokeWidth={2.2} /></span><span><b>Campus Partner</b><small>Beyond the Earth 2027</small></span></div>
  </div>
);

const CSS = `
.ka{position:relative;width:350px;max-width:100%;height:420px;margin:0 auto}
.ka-card{position:absolute;width:236px;display:flex;flex-direction:column;gap:9px;padding:16px 16px 15px;border-radius:22px;background:#fff;
  border:1px solid #ececf0;box-shadow:0 26px 50px -34px rgba(0,0,0,.45)}
.ka-give{left:0;top:0;transform:rotate(-3deg)}
.ka-get{right:0;top:200px;transform:rotate(2deg);background:#1d1d1f;border-color:#1d1d1f}
.ka-h{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
.ka-get .ka-h{color:#a1a1a6}
.ka-row{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:650;color:#1d1d1f}
.ka-get .ka-row{color:#fff}
.ka-row svg{flex:none;width:22px;height:22px;padding:4px;border-radius:7px;background:#dcfce7;color:#15803d}
.ka-get .ka-row svg{background:#a3e635;color:#1d1d1f}
.ka-arrow{position:absolute;left:157px;top:170px;z-index:2;transform:rotate(90deg);width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#fff;border:1px solid #ececf0;color:#1d1d1f}
.ka-badge{position:absolute;left:4px;bottom:0;display:flex;align-items:center;gap:10px;padding:10px 14px 10px 10px;border-radius:18px;background:#fff;
  border:1px solid #ececf0;box-shadow:0 18px 36px -24px rgba(0,0,0,.4)}
.ka-ic{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%)}
.ka-badge b{display:block;font-size:13px;color:#1d1d1f}.ka-badge small{display:block;font-size:11.5px;color:#86868b}
`;
