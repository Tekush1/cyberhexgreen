import { Flag, Gift } from 'lucide-react';

/* Hero art for /holiday-hacking-challenges: an advent grid (1 to 24, today's door open) and a "contest closes" tag.
   Scoped CSS, plain HTML, same look as the other guide heroes. Decorative only; no third-party logos. */

const DAYS = Array.from({ length: 24 }, (_, i) => i + 1);
const OPEN = 15;

export const HolidayArt = () => (
  <div className="ha" aria-hidden="true">
    <style>{CSS}</style>
    <div className="ha-card">
      <div className="ha-top"><span><Gift size={15} strokeWidth={2.4} />December</span><span>2026</span></div>
      <div className="ha-grid">
        {DAYS.map((d) => (
          <span key={d} className={`ha-d${d < OPEN ? ' ha-done' : ''}${d === OPEN ? ' ha-today' : ''}`}>{d === OPEN ? <Flag size={14} strokeWidth={2.6} /> : d}</span>
        ))}
      </div>
    </div>
    <div className="ha-tag"><b>Contest closes</b><small>5 Jan 2027</small></div>
  </div>
);

const CSS = `
.ha{position:relative;width:340px;max-width:100%;height:330px;margin:0 auto;display:grid;place-items:center}
.ha-card{width:270px;border-radius:28px;background:#fff;border:1px solid #ececf0;box-shadow:0 30px 60px -36px rgba(0,0,0,.45);overflow:hidden;transform:rotate(-3deg)}
.ha-top{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#1d1d1f;color:#fff;font-size:13px;font-weight:800;letter-spacing:.06em}
.ha-top span{display:inline-flex;align-items:center;gap:7px}
.ha-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;padding:14px}
.ha-d{aspect-ratio:1;border-radius:10px;display:grid;place-items:center;font-size:13px;font-weight:700;color:#424245;background:#f5f5f7}
.ha-done{background:#e8f5e9;color:#15803d}
.ha-today{background:#e11d48;color:#fff;box-shadow:0 10px 20px -10px rgba(225,29,72,.8);animation:ha-pulse 2.4s ease-in-out infinite}
.ha-tag{position:absolute;right:0;bottom:8px;padding:11px 14px;border-radius:18px;background:#fff;border:1px solid #ececf0;box-shadow:0 18px 36px -24px rgba(0,0,0,.4)}
.ha-tag b{display:block;font-size:13px;color:#1d1d1f}.ha-tag small{display:block;font-size:11.5px;color:#86868b}
@keyframes ha-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@media (prefers-reduced-motion:reduce){.ha-today{animation:none}}
`;
