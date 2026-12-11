import type { ReactElement } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { CategoryFigure } from '../../content/categories/types';

/* Drawings for the CTF category pages (src/pages/CategoryPage.tsx). Plain SVG and CSS, scoped class names,
   no colours from the automatic light/dark theme. Motion stops for people who ask for reduced motion. */

/** Hero art: the category's icon with three satellites circling it. The same for every category. */
export const OrbitArt = ({ Icon }: { Icon: LucideIcon }) => (
  <div className="cgo" aria-hidden="true">
    <style>{ORBIT_CSS}</style>
    {([[300, -18, 16, 'k'], [228, 30, 11, 'r'], [158, 76, 20, 'g']] as const).map(([size, tilt, secs, dot]) => (
      <div key={size} className="cgo-tilt" style={{ transform: `rotate(${tilt}deg)` }}>
        <div className="cgo-plane">
          <div className="cgo-ring" style={{ width: size, height: size, animationDuration: `${secs}s` }}>
            <span className={`cgo-dot cgo-${dot}`} />
          </div>
        </div>
      </div>
    ))}
    <span className="cgo-tile"><Icon size={46} strokeWidth={1.7} /></span>
  </div>
);

const ORBIT_CSS = `
.cgo{position:relative;width:340px;height:340px;max-width:100%;margin:0 auto;border-radius:50%;
  background:radial-gradient(circle at 50% 50%,#fff 0%,#fff 38%,#f6f6f8 70%,#fff 71%)}
.cgo-tilt{position:absolute;inset:0;display:grid;place-items:center}
.cgo-plane{transform:rotateX(70deg);transform-style:preserve-3d;display:grid;place-items:center}
.cgo-ring{position:relative;border-radius:50%;border:1.5px solid #dedee4;transform-style:preserve-3d;animation:cgo-spin linear infinite}
.cgo-dot{position:absolute;top:50%;right:-7px;width:13px;height:13px;margin-top:-6.5px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.18);
  transform:rotateX(-70deg);animation:cgo-face linear infinite;animation-duration:inherit}
.cgo-k{background:#1d1d1f}.cgo-r{background:#e11d48}.cgo-g{background:#a1a1a6}
.cgo-tile{position:absolute;left:50%;top:50%;width:108px;height:108px;margin:-54px 0 0 -54px;border-radius:32px;display:grid;place-items:center;color:#fff;
  background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 22px 44px -18px rgba(225,29,72,.6),0 8px 18px -10px rgba(0,0,0,.25)}
@keyframes cgo-spin{to{transform:rotate(360deg)}}
@keyframes cgo-face{from{transform:rotate(0deg) rotateX(-70deg)}to{transform:rotate(-360deg) rotateX(-70deg)}}
@media (prefers-reduced-motion:reduce){.cgo-ring,.cgo-dot{animation:none}}
`;

/** GNSS: four satellites and a receiver. Satellites 1 to 3 give the position, the 4th the receiver's clock.
    Two layouts of the same drawing: wide for tablets and laptops, narrow (bigger labels) for phones. */
const FourSatellites = ({ w, xs, className }: { w: number; xs: [number, number, number, number]; className: string }) => {
  const cx = w / 2;
  const ry = 236;
  // On the dotted orbit (an ellipse around the receiver), so each satellite sits on it.
  const orx = cx - 22;
  const onOrbit = (x: number) => 250 - 214 * Math.sqrt(Math.max(0, 1 - ((x - cx) / orx) ** 2));
  const sats = xs.map((x, i) => ({ x, y: Math.round(onOrbit(x)), n: i + 1, red: i === 3 }));
  return (
    <svg viewBox={`0 0 ${w} 300`} className={`cgf ${className}`} role="img" aria-label="Four satellites send signals to a receiver on Earth. Satellites 1 to 3 fix the position; satellite 4 corrects the receiver's clock.">
      <defs>
        <linearGradient id={`cgf-earth-${w}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f6" />
          <stop offset="1" stopColor="#f8f9fb" />
        </linearGradient>
      </defs>
      <ellipse cx={cx} cy={250} rx={orx} ry={214} fill="none" stroke="#ececf0" strokeDasharray="2 7" />
      {sats.map((s) => <line key={s.n} x1={s.x} y1={s.y} x2={cx} y2={ry} className={s.red ? 'cgf-ray cgf-ray-r' : 'cgf-ray'} />)}
      <circle cx={cx} cy={772} r={536} fill={`url(#cgf-earth-${w})`} stroke="#e3e6ec" />
      <circle cx={cx} cy={ry} r={17} className="cgf-pulse" />
      <circle cx={cx} cy={ry} r={8} fill="#e11d48" stroke="#fff" strokeWidth={3} />
      <text x={cx} y={ry + 36} textAnchor="middle" className="cgf-t cgf-strong">Receiver</text>
      {sats.map((s) => (
        <g key={s.n} transform={`translate(${s.x} ${s.y})`}>
          <g fill={s.red ? '#e11d48' : '#1d1d1f'}>
            <rect x={-29} y={-6} width={17} height={12} rx={2} />
            <rect x={12} y={-6} width={17} height={12} rx={2} />
            <rect x={-12} y={-1} width={24} height={2} />
            <rect x={-8} y={-9} width={16} height={18} rx={4} />
          </g>
          <circle cx={0} cy={-27} r={11} fill={s.red ? '#e11d48' : '#f2f2f5'} />
          <text x={0} y={-22.5} textAnchor="middle" className="cgf-n" fill={s.red ? '#fff' : '#1d1d1f'}>{s.n}</text>
          <text x={0} y={31} textAnchor="middle" className={s.red ? 'cgf-t cgf-red' : 'cgf-t'}>{s.red ? 'Clock' : 'Position'}</text>
        </g>
      ))}
    </svg>
  );
};

const GnssFourSatellites = () => (
  <>
    <style>{FIG_CSS}</style>
    <FourSatellites w={680} xs={[96, 236, 444, 584]} className="cgf-wide" />
    <FourSatellites w={400} xs={[46, 140, 260, 354]} className="cgf-narrow" />
  </>
);

const FIG_CSS = `
.cgf{display:block;width:100%;height:auto;font-family:Inter,'Archivo',system-ui,sans-serif}
.cgf-narrow{display:none}
@media(max-width:560px){.cgf-wide{display:none}.cgf-narrow{display:block}.cgf-narrow .cgf-t{font-size:14px}}
.cgf-ray{stroke:#c7c7cc;stroke-width:1.6;stroke-dasharray:5 7;animation:cgf-flow 1.4s linear infinite}
.cgf-ray-r{stroke:#e11d48;opacity:.75}
.cgf-pulse{fill:rgba(225,29,72,.14);transform-box:fill-box;transform-origin:center;animation:cgf-pulse 2.4s ease-out infinite}
.cgf-t{font-size:13px;font-weight:600;fill:#6e6e73}
.cgf-strong{fill:#1d1d1f;font-weight:700}
.cgf-red{fill:#e11d48}
.cgf-n{font-size:12px;font-weight:800}
@keyframes cgf-flow{to{stroke-dashoffset:-24}}
@keyframes cgf-pulse{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.9);opacity:0}}
@media (prefers-reduced-motion:reduce){.cgf-ray,.cgf-pulse{animation:none}}
`;

const FIGURES: Record<CategoryFigure, () => ReactElement> = {
  'gnss-four-satellites': GnssFourSatellites,
};

export const Figure = ({ id }: { id: CategoryFigure }) => {
  const F = FIGURES[id];
  return F ? <F /> : null;
};
