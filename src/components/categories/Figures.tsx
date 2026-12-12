import type { ReactElement } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { CategoryFigure } from '../../content/categories/types';
import { CTF_FIGURES as CTF_ONLY } from './CtfFigures';
import { BOUNTY_FIGURES } from './BountyFigures';

/** Drawings that carry their own styles (the /what-is-a-ctf and /bug-bounty-roadmap pages). */
const CTF_FIGURES = { ...CTF_ONLY, ...BOUNTY_FIGURES };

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
    <FourSatellites w={680} xs={[96, 236, 444, 584]} className="cgf-wide" />
    <FourSatellites w={400} xs={[46, 140, 260, 354]} className="cgf-narrow" />
  </>
);

/** A small satellite (solar panels, body), centred on 0,0. */
const SatGlyph = ({ fill }: { fill: string }) => (
  <g fill={fill}>
    <rect x={-29} y={-6} width={17} height={12} rx={2} />
    <rect x={12} y={-6} width={17} height={12} rx={2} />
    <rect x={-12} y={-1} width={24} height={2} />
    <rect x={-8} y={-9} width={16} height={18} rx={4} />
  </g>
);

/** A ground station dish on a stand; the base sits on 0,0. */
const DishGlyph = () => (
  <g>
    <rect x={-15} y={-5} width={30} height={5} rx={2} fill="#1d1d1f" />
    <rect x={-2} y={-22} width={4} height={18} fill="#1d1d1f" />
    <g transform="translate(0 -26) rotate(-32)">
      <path d="M-20 -8 Q0 16 20 -8" fill="none" stroke="#1d1d1f" strokeWidth={4.5} strokeLinecap="round" />
      <line x1={0} y1={4} x2={0} y2={-14} stroke="#1d1d1f" strokeWidth={2.5} />
      <circle cx={0} cy={-16} r={3} fill="#1d1d1f" />
    </g>
  </g>
);

type LinkLayout = {
  w: number; h: number; earth: [number, number, number]; ground: [number, number]; sat: [number, number];
  up: string; down: string; upLabel: [number, number, 'start' | 'end']; downLabel: [number, number, 'start' | 'end']; groundLabelY: number;
};

/** SATCOM: commands go up (uplink), telemetry and data come down (downlink). */
const LinkDrawing = ({ l, className }: { l: LinkLayout; className: string }) => (
  <svg viewBox={`0 0 ${l.w} ${l.h}`} className={`cgf ${className}`} role="img" aria-label="A ground station sends commands up to a satellite on the uplink, and the satellite sends telemetry and data down on the downlink.">
    <defs>
      <linearGradient id={`cgl-earth-${l.w}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef1f6" /><stop offset="1" stopColor="#f8f9fb" /></linearGradient>
      <marker id={`cgl-ar-${l.w}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#e11d48" /></marker>
      <marker id={`cgl-ak-${l.w}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#1d1d1f" /></marker>
    </defs>
    <circle cx={l.earth[0]} cy={l.earth[1]} r={l.earth[2]} fill={`url(#cgl-earth-${l.w})`} stroke="#e3e6ec" />
    <path d={l.up} fill="none" className="cgf-ray cgf-ray-r" markerEnd={`url(#cgl-ar-${l.w})`} />
    <path d={l.down} fill="none" className="cgf-ray cgf-ray-k" markerEnd={`url(#cgl-ak-${l.w})`} />
    <g transform={`translate(${l.ground[0]} ${l.ground[1]})`}><DishGlyph /></g>
    <text x={l.ground[0]} y={l.groundLabelY} textAnchor="middle" className="cgf-t cgf-strong">Ground station</text>
    <g transform={`translate(${l.sat[0]} ${l.sat[1]})`}><SatGlyph fill="#1d1d1f" /></g>
    <text x={l.sat[0]} y={l.sat[1] - 24} textAnchor="middle" className="cgf-t cgf-strong">Satellite</text>
    <text x={l.upLabel[0]} y={l.upLabel[1]} textAnchor={l.upLabel[2]} className="cgf-t cgf-red cgf-strong-red">Uplink</text>
    <text x={l.upLabel[0]} y={l.upLabel[1] + 18} textAnchor={l.upLabel[2]} className="cgf-t">commands</text>
    <text x={l.downLabel[0]} y={l.downLabel[1]} textAnchor={l.downLabel[2]} className="cgf-t cgf-strong">Downlink</text>
    <text x={l.downLabel[0]} y={l.downLabel[1] + 18} textAnchor={l.downLabel[2]} className="cgf-t">telemetry and data</text>
  </svg>
);

const SatcomLink = () => (
  <>
    <LinkDrawing className="cgf-wide" l={{ w: 600, h: 290, earth: [300, 1300, 1060], ground: [130, 254], sat: [470, 80],
      up: 'M150 222 Q250 110 444 88', down: 'M462 104 Q360 212 166 236', upLabel: [262, 112, 'end'], downLabel: [376, 212, 'start'], groundLabelY: 280 }} />
    <LinkDrawing className="cgf-narrow" l={{ w: 380, h: 340, earth: [190, 1350, 1060], ground: [70, 296], sat: [300, 74],
      up: 'M86 262 Q120 120 278 86', down: 'M292 100 Q250 252 98 282', upLabel: [24, 104, 'start'], downLabel: [372, 214, 'end'], groundLabelY: 326 }} />
  </>
);

type OrbitLayout = { w: number; h: number; c: [number, number]; earthR: number; r: [number, number, number]; legend: 'side' | 'below' };

const ORBITS = [
  { name: 'LEO', note: 'below 2,000 km', ring: '#1d1d1f', dot: '#1d1d1f', secs: 9, start: 200 },
  { name: 'MEO', note: 'about 2,000 to 35,500 km', ring: '#a1a1a6', dot: '#86868b', secs: 18, start: 320 },
  { name: 'GEO', note: '35,786 km, above the equator', ring: '#e11d48', dot: '#e11d48', secs: 36, start: 60 },
] as const;

/** Orbital mechanics: LEO, MEO and GEO rings around Earth (not to scale). Lower orbits lap faster. */
const OrbitDrawing = ({ l, className }: { l: OrbitLayout; className: string }) => {
  const [cx, cy] = l.c;
  const at = (r: number, deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
  const side = l.legend === 'side';
  return (
    <svg viewBox={`0 0 ${l.w} ${l.h}`} className={`cgf ${className}`} role="img" aria-label="Three orbits around Earth, not to scale: low Earth orbit below 2,000 km, medium Earth orbit about 2,000 to 35,500 km, and geostationary orbit at 35,786 km above the equator.">
      <defs>
        <radialGradient id={`cgo-earth-${l.w}`} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#f4f7fc" /><stop offset="1" stopColor="#dde5f1" /></radialGradient>
      </defs>
      {ORBITS.map((o, i) => <circle key={o.name} cx={cx} cy={cy} r={l.r[i]} fill="none" stroke={o.ring} strokeWidth={1.6} strokeDasharray={i === 1 ? '3 6' : undefined} opacity={i === 2 ? 0.85 : 0.7} />)}
      <circle cx={cx} cy={cy} r={l.earthR} fill={`url(#cgo-earth-${l.w})`} stroke="#d3dbe8" />
      <text x={cx} y={cy + 4.5} textAnchor="middle" className="cgf-t">Earth</text>
      {ORBITS.map((o, i) => {
        const [x, y] = at(l.r[i], o.start);
        return (
          <g key={o.name} className="cgf-spin" style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: `${o.secs}s` }}>
            <circle cx={x} cy={y} r={6.5} fill={o.dot} stroke="#fff" strokeWidth={2.5} />
          </g>
        );
      })}
      {side
        ? ORBITS.map((o, i) => {
            const ly = [100, 156, 214][i];
            const [px, py] = at(l.r[i], [-38, 0, 32][i]);
            return (
              <g key={o.name}>
                <line x1={px} y1={py} x2={428} y2={ly - 5} stroke="#d2d2d7" />
                <text x={436} y={ly} className={i === 2 ? 'cgf-t cgf-strong-red cgf-red' : 'cgf-t cgf-strong'}>{o.name}</text>
                <text x={436} y={ly + 18} className="cgf-t">{o.note}</text>
              </g>
            );
          })
        : ORBITS.map((o, i) => (
            <g key={o.name} transform={`translate(28 ${310 + i * 28})`}>
              <circle cx={6} cy={-5} r={6} fill={o.dot} />
              <text x={20} y={0} className={i === 2 ? 'cgf-t cgf-strong-red cgf-red' : 'cgf-t cgf-strong'}>{o.name}</text>
              <text x={62} y={0} className="cgf-t">{o.note}</text>
            </g>
          ))}
    </svg>
  );
};

const OrbitTypes = () => (
  <>
    <OrbitDrawing className="cgf-wide" l={{ w: 640, h: 300, c: [250, 150], earthR: 34, r: [56, 94, 136], legend: 'side' }} />
    <OrbitDrawing className="cgf-narrow" l={{ w: 360, h: 390, c: [180, 140], earthR: 30, r: [50, 86, 126], legend: 'below' }} />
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
.cgf-ray-k{stroke:#1d1d1f;opacity:.7}
.cgf-strong-red{font-weight:700}
.cgf-small{font-size:12px;fill:#a1a1a6}
.cgf-spin{transform-box:view-box;animation:cgf-rot linear infinite}
@keyframes cgf-rot{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cgf-ray,.cgf-pulse,.cgf-spin{animation:none}}
`;

const FIGURES: Record<Exclude<CategoryFigure, keyof typeof CTF_FIGURES>, () => ReactElement> = {
  'gnss-four-satellites': GnssFourSatellites,
  'satcom-link': SatcomLink,
  'orbit-types': OrbitTypes,
};

/** The SVG drawings above share FIG_CSS; the /what-is-a-ctf drawings (CtfFigures.tsx) carry their own styles. */
export const Figure = ({ id }: { id: CategoryFigure }) => {
  if (id in CTF_FIGURES) {
    const C = CTF_FIGURES[id as keyof typeof CTF_FIGURES];
    return <C />;
  }
  const F = FIGURES[id as keyof typeof FIGURES];
  return F ? <><style>{FIG_CSS}</style><F /></> : null;
};
