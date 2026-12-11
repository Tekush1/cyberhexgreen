import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock, Flag, Globe2, Link2, MessagesSquare, Trophy, X } from 'lucide-react';
import { REGIONS, FINALE_PATH, FINALE_PER_REGION, REGION_OF, regionForCode, type Region } from '../../data/regions';
import { EVENT_COUNTRIES } from '../../data/eventCountries';
import { flagUrl } from '../../data/countries';
import { DISCORD_URL } from '../../data/community';

/* Beyond the Earth 2027: how teams reach the Grand Finale. White premium section: two-round strip,
   six region cards (each opens a details sheet: local qualifier times, how the top 10 are chosen, every
   country in the region) and a "find your region" picker.
   Scoped class names (not Tailwind), so the automatic light theme leaves it as designed. */

const START = Date.UTC(2027, 1, 27, 4, 30); // qualifier: Sat 27 Feb 2027, 04:30-16:30 UTC
const END = Date.UTC(2027, 1, 27, 16, 30);

const part = (ms: number, tz: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: tz, ...o }).format(ms);
const localRange = (tz: string) => {
  const d1 = part(START, tz, { weekday: 'short' }), d2 = part(END, tz, { weekday: 'short' });
  const t1 = part(START, tz, { hour: 'numeric', minute: '2-digit' }), t2 = part(END, tz, { hour: 'numeric', minute: '2-digit' });
  return d1 === d2 ? `${d1} ${t1} – ${t2}` : `${d1} ${t1} – ${d2} ${t2}`;
};
const ALIAS: Record<string, string> = { Calcutta: 'Kolkata', Kiev: 'Kyiv', Saigon: 'Ho Chi Minh City', Rangoon: 'Yangon', Katmandu: 'Kathmandu' };
const cityName = (tz: string) => { const c = tz.split('/').pop()!.replace(/_/g, ' '); return ALIAS[c] || c; };
const countriesOf = (r: Region) => EVENT_COUNTRIES.filter((c) => REGION_OF[c.code] === r.id);

export const RegionsSection = ({ asH1 = false, deepLink = false, note }: { asH1?: boolean; deepLink?: boolean; note?: ReactNode }) => {
  const [code, setCode] = useState('');
  const [open, setOpen] = useState<Region | null>(null);
  const picked = code ? regionForCode(code) : null;
  const country = EVENT_COUNTRIES.find((c) => c.code === code)?.name;
  const H = asH1 ? 'h1' : 'h2';

  // Shareable region links (?region=africa): open that region on load, and keep the address in step.
  useEffect(() => {
    if (!deepLink) return;
    const id = new URLSearchParams(window.location.search).get('region');
    const r = REGIONS.find((x) => x.id === id);
    if (r) setOpen(r);
  }, [deepLink]);
  const show = (r: Region | null) => {
    setOpen(r);
    if (!deepLink) return;
    const u = new URL(window.location.href);
    if (r) u.searchParams.set('region', r.id); else u.searchParams.delete('region');
    window.history.replaceState(window.history.state, '', u.pathname + u.search + u.hash);
  };

  return (
    <section aria-labelledby="rgn-h" className="rgn">
      <style>{CSS}</style>
      <H id="rgn-h" className="rgn-h2">Road to the Grand Finale</H>
      <p className="rgn-sub">Every team plays the same global qualifier. The top {FINALE_PER_REGION} teams of each region earn their ticket to the Grand Finale.</p>
      {note && <p className="rgn-note">{note}</p>}

      <div className="rgn-rounds">
        <div className="rgn-round">
          <span className="rgn-round-ic"><Flag size={20} aria-hidden /></span>
          <span><small>Round 01</small><b>Global Qualifier</b><em>Sat 27 Feb 2027 · 12 hours · open to teams worldwide</em></span>
        </div>
        <span className="rgn-arrow" aria-hidden><ArrowRight size={20} /></span>
        <div className="rgn-round final">
          <span className="rgn-round-ic"><Trophy size={20} aria-hidden /></span>
          <span><small>Round 02</small><b>Grand Finale</b><em>Top {FINALE_PER_REGION} teams from each of the 6 regions · one global champion</em></span>
        </div>
      </div>

      <ul className="rgn-grid">
        {REGIONS.map((r, i) => {
          const n = countriesOf(r).length;
          return (
            <li key={r.id}>
              <button type="button" className={`rgn-card${picked?.id === r.id ? ' on' : ''}`} style={{ ['--rc' as string]: r.color }} onClick={() => show(r)} aria-haspopup="dialog">
                <span className="rgn-card-top">
                  <span className="rgn-idx"><i />Region 0{i + 1}</span>
                  <span className="rgn-num"><b>{FINALE_PER_REGION}</b><small>finale<br />places</small></span>
                </span>
                <span className="rgn-name">{r.name}</span>
                <span className="rgn-sum">{r.summary}</span>
                <span className="rgn-card-foot">
                  <span className="rgn-flags">
                    {r.flags.slice(0, 5).map((f) => <img key={f} src={flagUrl(f)} alt="" width={28} height={28} loading="lazy" />)}
                    <span className="rgn-more">+{n - 5}</span>
                  </span>
                  <span className="rgn-open">View region <ArrowRight size={15} aria-hidden /></span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="rgn-find">
        <span className="rgn-find-ic"><Globe2 size={20} aria-hidden /></span>
        <label className="rgn-find-l">
          <b>Which region are you in?</b>
          <select value={code} onChange={(e) => setCode(e.target.value)} aria-label="Your country">
            <option value="">Choose your country</option>
            {EVENT_COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>
        </label>
        <p className="rgn-find-r" aria-live="polite">
          {picked
            ? <>{country} plays in <b style={{ color: picked.color }}>{picked.name}</b>. <button type="button" onClick={() => show(picked)}>Open {picked.name} <ArrowRight size={14} aria-hidden /></button></>
            : 'Pick your country to see your region and its qualifier time.'}
        </p>
      </div>

      {open && createPortal(<RegionSheet r={open} share={deepLink} onClose={() => show(null)} />, document.body)}
    </section>
  );
};

/** Compact card for the event page: links to the full Road to the Grand Finale page. */
export const FinaleTeaser = () => (
  <Link to={FINALE_PATH} className="rgt">
    <style>{CSS}</style>
    <span className="rgt-body">
      <span className="rgt-k"><Trophy size={15} aria-hidden /> Road to the Grand Finale</span>
      <b>6 regions. The top {FINALE_PER_REGION} teams of each reach the Grand Finale.</b>
      <span className="rgt-chips">{REGIONS.map((r) => <span key={r.id}><i style={{ background: r.color }} />{r.name}</span>)}</span>
    </span>
    <span className="rgt-btn">See how teams qualify <ArrowRight size={16} aria-hidden /></span>
  </Link>
);

const RegionSheet = ({ r, share, onClose }: { r: Region; share: boolean; onClose: () => void }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => { try { navigator.clipboard.writeText(window.location.href).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }); } catch { /* clipboard blocked */ } };
  const list = countriesOf(r);
  const idx = REGIONS.findIndex((x) => x.id === r.id) + 1;
  const [mine, setMine] = useState<{ tz: string; range: string } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) setMine({ tz: cityName(tz), range: localRange(tz) });
    } catch { /* no time zone support */ }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <div className="rgs-scrim" onClick={onClose}>
      <div className="rgs-sheet" role="dialog" aria-modal="true" aria-labelledby="rgs-h" style={{ ['--rc' as string]: r.color }} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="rgs-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <header className="rgs-head">
          <p className="rgs-eyebrow"><i />Region 0{idx} · Beyond the Earth 2027</p>
          <h3 id="rgs-h">{r.name}</h3>
          <div className="rgs-stats">
            <span><b>{FINALE_PER_REGION}</b> Grand Finale places</span>
            <span><b>{list.length}</b> countries</span>
            <span><b>12 h</b> qualifier on 27 Feb</span>
          </div>
        </header>

        <div className="rgs-body">
          <section>
            <h4><Clock size={16} aria-hidden /> Qualifier time in this region</h4>
            <ul className="rgs-times">
              {r.cities.map(([city, tz]) => <li key={city}><small>{city}</small><b>{localRange(tz)}</b></li>)}
              {mine && <li className="you"><small>Your time · {mine.tz}</small><b>{mine.range}</b></li>}
            </ul>
          </section>

          <section>
            <h4><Trophy size={16} aria-hidden /> How the top {FINALE_PER_REGION} are chosen</h4>
            <ol className="rgs-steps">
              <li><b>Play the global qualifier</b><span>Every team plays the same challenges on Saturday 27 February 2027.</span></li>
              <li><b>Ranked within your region</b><span>Your region comes from the country on your team's registration.</span></li>
              <li><b>Top {FINALE_PER_REGION} go to the Grand Finale</b><span>Once the results are checked, the best {FINALE_PER_REGION} teams of {r.name} get their ticket.</span></li>
            </ol>
          </section>

          <section>
            <h4><Globe2 size={16} aria-hidden /> Countries in {r.name} ({list.length})</h4>
            <ul className="rgs-countries">
              {list.map((c) => {
                const src = flagUrl(c.code);
                return <li key={c.code}>{src ? <img src={src} alt="" width={22} height={22} loading="lazy" /> : <span className="rgs-noflag" />}<span className="rgs-cn">{c.name}</span></li>;
              })}
            </ul>
          </section>
        </div>

        <footer className="rgs-foot">
          <Link to="/beyond-the-earth?registrationform" className="rgs-btn">Register your team <ArrowRight size={17} aria-hidden /></Link>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="rgs-btn rgs-dc"><MessagesSquare size={17} aria-hidden /> Join the Discord <ArrowUpRight size={15} aria-hidden /></a>
          {share && <button type="button" className="rgs-btn rgs-ghost" onClick={copy}>{copied ? <Check size={17} aria-hidden /> : <Link2 size={17} aria-hidden />}{copied ? 'Link copied' : `Copy ${r.name} link`}</button>}
        </footer>
      </div>
    </div>
  );
};

const CSS = `
.rgn{margin-top:72px;font-family:Inter,'Archivo',system-ui,sans-serif;color:#1d1d1f}
.rgn-h2{display:inline-block;margin:0;font-size:clamp(34px,5.4vw,64px);line-height:1.04;letter-spacing:-.045em;font-weight:800;
  background:linear-gradient(90deg,#7c4a03 0%,#a8700f 42%,#b8860b 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.rgn-sub{margin:14px 0 0;font-size:17px;line-height:1.6;color:#6e6e73;max-width:620px}
.rgn-rounds{display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;gap:12px;margin-top:30px}
@media(max-width:720px){.rgn-rounds{grid-template-columns:1fr}.rgn-arrow{transform:rotate(90deg);justify-self:center}}
.rgn-round{display:flex;gap:14px;align-items:flex-start;padding:18px 20px;border-radius:22px;background:#fff;border:1px solid #e8e8ed;box-shadow:0 12px 30px -24px rgba(0,0,0,.35)}
.rgn-round.final{background:linear-gradient(135deg,#fffbeb,#fef3c7);border-color:#f3d58c}
.rgn-round-ic{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#f5f5f7;color:#1d1d1f}
.rgn-round.final .rgn-round-ic{background:#fff;color:#b7791f;box-shadow:0 6px 14px -8px rgba(183,121,31,.6)}
.rgn-round > span:last-child{display:flex;flex-direction:column;gap:3px}
.rgn-round small{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#86868b}
.rgn-round.final small{color:#a16207}
.rgn-round b{font-size:19px;letter-spacing:-.02em}.rgn-round em{font-style:normal;font-size:13.5px;line-height:1.45;color:#6e6e73}
.rgn-arrow{align-self:center;color:#a1a1a6;display:grid}
.rgn-grid{list-style:none;padding:0;margin:22px 0 0;display:grid;gap:14px;grid-template-columns:1fr}
@media(min-width:640px){.rgn-grid{grid-template-columns:1fr 1fr}}
@media(min-width:1024px){.rgn-grid{grid-template-columns:repeat(3,1fr)}}
.rgn-card{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;width:100%;height:100%;padding:20px 20px 18px;border-radius:24px;cursor:pointer;overflow:hidden;isolation:isolate;
  background:#fff;border:1px solid #e8e8ed;color:#1d1d1f;box-shadow:0 16px 36px -28px rgba(0,0,0,.4);
  transition:transform .22s cubic-bezier(.2,.8,.2,1),border-color .22s,box-shadow .22s}
.rgn-card:before{content:"";position:absolute;right:-80px;top:-90px;width:250px;height:250px;border-radius:50%;z-index:-1;background:radial-gradient(circle,var(--rc) 0%,transparent 66%);opacity:.16;transition:opacity .22s}
.rgn-card:hover,.rgn-card:focus-visible{transform:translateY(-4px);border-color:color-mix(in srgb,var(--rc) 55%,#e8e8ed);box-shadow:0 30px 60px -32px color-mix(in srgb,var(--rc) 65%,transparent)}
.rgn-card:hover:before,.rgn-card:focus-visible:before,.rgn-card.on:before{opacity:.3}
.rgn-card.on{border-color:var(--rc);box-shadow:0 0 0 3px color-mix(in srgb,var(--rc) 28%,transparent),0 16px 36px -28px rgba(0,0,0,.4)}
.rgn-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.rgn-idx{display:inline-flex;align-items:center;gap:8px;font-size:11.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#86868b}
.rgn-idx i{width:8px;height:8px;border-radius:50%;background:var(--rc);box-shadow:0 0 0 4px color-mix(in srgb,var(--rc) 18%,transparent)}
.rgn-num{display:flex;align-items:center;gap:7px}
.rgn-num b{font-size:38px;line-height:1;font-weight:800;letter-spacing:-.05em;background:linear-gradient(180deg,#1d1d1f 35%,color-mix(in srgb,var(--rc) 80%,#000));-webkit-background-clip:text;background-clip:text;color:transparent}
.rgn-num small{font-size:10.5px;line-height:1.15;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#86868b}
.rgn-name{display:block;margin-top:10px;font-size:23px;font-weight:800;letter-spacing:-.03em}
.rgn-sum{display:block;margin-top:8px;font-size:13.6px;line-height:1.55;color:#6e6e73;flex:1}
.rgn-card-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:18px}
.rgn-flags{display:flex;align-items:center}
.rgn-flags img{width:28px;height:28px;border-radius:50%;object-fit:cover;border:2px solid #fff;margin-left:-6px;background:#eee;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
.rgn-flags img:first-child{margin-left:0}
.rgn-more{margin-left:-6px;height:28px;min-width:28px;padding:0 7px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:700;background:#f5f5f7;border:2px solid #fff;color:#6e6e73}
.rgn-open{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:#fff;padding:9px 14px;border-radius:999px;background:#111;box-shadow:0 8px 18px -10px rgba(0,0,0,.6);transition:background .2s,transform .2s}
.rgn-card:hover .rgn-open{background:#000;transform:translateX(2px)}
.rgn-find{display:grid;grid-template-columns:auto 1fr;gap:8px 14px;align-items:center;margin-top:16px;padding:18px 20px;border-radius:22px;background:#f5f5f7}
@media(min-width:900px){.rgn-find{grid-template-columns:auto minmax(0,300px) 1fr}}
.rgn-find-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#fff;color:#1d1d1f}
.rgn-find-l{display:flex;flex-direction:column;gap:7px;min-width:0}.rgn-find-l b{font-size:14.5px}
.rgn-find-l select{height:46px;border-radius:13px;border:1px solid #d2d2d7;background:#fff;color:#1d1d1f;padding:0 12px;font:inherit;font-size:15px;min-width:0}
.rgn-find-r{margin:0;font-size:14.5px;line-height:1.55;color:#424245;grid-column:1/-1}
@media(min-width:900px){.rgn-find-r{grid-column:auto}}
.rgn-find-r b{filter:saturate(1.2) brightness(.82)}
.rgn-find-r button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:7px 13px;border-radius:999px;background:#111;color:#fff;font-size:13px;font-weight:700}

.rgs-scrim{position:fixed;inset:0;z-index:130;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,15,20,.38);
  -webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);font-family:Inter,'Archivo',system-ui,sans-serif;animation:rgsIn .2s ease}
@keyframes rgsIn{from{opacity:0}to{opacity:1}}
@keyframes rgsUp{from{opacity:0;transform:translateY(22px) scale(.985)}to{opacity:1;transform:none}}
.rgs-sheet{position:relative;width:100%;max-width:780px;max-height:calc(100vh - 32px);overflow:auto;border-radius:30px;background:#fff;color:#1d1d1f;
  box-shadow:0 50px 120px -40px rgba(0,0,0,.45);animation:rgsUp .32s cubic-bezier(.2,.8,.2,1)}
@media(max-width:640px){.rgs-scrim{align-items:flex-end;padding:0}.rgs-sheet{max-height:92vh;border-radius:26px 26px 0 0}}
.rgs-close{position:absolute;right:14px;top:14px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:#f5f5f7;color:#1d1d1f;display:grid;place-items:center;cursor:pointer}
.rgs-head{padding:34px 30px 26px;border-bottom:1px solid #f0f0f3;
  background:radial-gradient(620px 260px at 0% 0%,color-mix(in srgb,var(--rc) 24%,#fff),#fff 72%)}
.rgs-eyebrow{display:flex;align-items:center;gap:8px;margin:0;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6e6e73}
.rgs-eyebrow i{width:8px;height:8px;border-radius:50%;background:var(--rc);box-shadow:0 0 0 4px color-mix(in srgb,var(--rc) 20%,transparent)}
.rgs-head h3{margin:10px 0 0;font-size:clamp(30px,5vw,44px);line-height:1.02;letter-spacing:-.04em;font-weight:800}
.rgs-stats{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.rgs-stats span{padding:8px 13px;border-radius:999px;background:#fff;border:1px solid #e8e8ed;font-size:13px;color:#6e6e73}
.rgs-stats b{color:#1d1d1f}
.rgs-body{padding:8px 30px 6px}
.rgs-body section{padding:20px 0;border-bottom:1px solid #f0f0f3}.rgs-body section:last-child{border-bottom:0}
.rgs-body h4{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:14px;font-weight:700;color:#1d1d1f}
.rgs-body h4 svg{color:color-mix(in srgb,var(--rc) 80%,#000)}
.rgs-times{list-style:none;padding:0;margin:0;display:grid;gap:8px;grid-template-columns:1fr}
@media(min-width:560px){.rgs-times{grid-template-columns:1fr 1fr}}
.rgs-times li{display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:16px;background:#f5f5f7}
.rgs-times small{font-size:12px;color:#86868b}.rgs-times b{font-size:15px;letter-spacing:-.01em}
.rgs-times li.you{grid-column:1/-1;background:color-mix(in srgb,var(--rc) 12%,#fff);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rc) 45%,#fff)}
.rgs-steps{list-style:none;padding:0;margin:0;display:grid;gap:10px;counter-reset:s}
.rgs-steps li{position:relative;padding:2px 0 2px 44px;counter-increment:s;display:flex;flex-direction:column;gap:2px}
.rgs-steps li:before{content:counter(s);position:absolute;left:0;top:0;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-size:13px;font-weight:800;background:#111;color:#fff}
.rgs-steps b{font-size:15px}.rgs-steps span{font-size:13.5px;line-height:1.5;color:#6e6e73}
.rgs-countries{list-style:none;padding:0;margin:0;display:grid;gap:6px;grid-template-columns:repeat(2,minmax(0,1fr))}
@media(min-width:640px){.rgs-countries{grid-template-columns:repeat(3,minmax(0,1fr))}}
.rgs-countries li{display:flex;align-items:center;gap:9px;min-width:0;padding:8px 10px;border-radius:12px;background:#f5f5f7;font-size:13.5px;color:#1d1d1f;white-space:nowrap}
.rgs-countries img{width:22px;height:22px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 1px rgba(0,0,0,.08)}
.rgs-cn{min-width:0;overflow:hidden;text-overflow:ellipsis}
.rgs-noflag{width:22px;height:22px;border-radius:50%;flex:none;background:#e5e5ea}
.rgs-foot{position:sticky;bottom:0;display:flex;flex-wrap:wrap;gap:10px;padding:16px 30px 22px;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 30%)}
.rgs-btn{display:inline-flex;align-items:center;gap:8px;height:50px;padding:0 22px;border-radius:15px;background:#111;color:#fff;font-weight:750;font-size:15px;text-decoration:none;box-shadow:0 12px 24px -14px rgba(0,0,0,.6)}
.rgs-btn.rgs-dc{background:linear-gradient(135deg,#5865F2,#4650c9);color:#fff}
.rgs-btn svg{flex:none}
@media(max-width:640px){.rgs-head{padding:30px 20px 22px}.rgs-body{padding:4px 20px}.rgs-foot{flex-direction:column;padding:14px 20px 20px}.rgs-btn{width:100%;justify-content:center}}
.rgn-note{display:inline-flex;align-items:center;gap:8px;margin:16px 0 0;padding:8px 14px;border-radius:999px;background:#fff7e0;border:1px solid #f3d58c;font-size:13.5px;font-weight:600;color:#7c4a03}
.rgs-btn.rgs-ghost{background:#f5f5f7;color:#1d1d1f;box-shadow:none;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:15px}
.rgt{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-top:64px;padding:22px 24px;border-radius:24px;background:#fff;border:1px solid #f0e2bd;
  box-shadow:0 18px 40px -30px rgba(124,74,3,.45);text-decoration:none;color:#1d1d1f;font-family:Inter,'Archivo',system-ui,sans-serif;
  background-image:radial-gradient(520px 200px at 0% 0%,#fff7df,#fff 70%);transition:transform .2s,box-shadow .2s}
.rgt:hover{transform:translateY(-2px);box-shadow:0 26px 50px -30px rgba(124,74,3,.55)}
.rgt-body{display:flex;flex-direction:column;gap:8px;min-width:0}
.rgt-k{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#a8700f}
.rgt b{font-size:20px;letter-spacing:-.02em;line-height:1.25}
.rgt-chips{display:flex;flex-wrap:wrap;gap:6px}
.rgt-chips span{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#f5f5f7;font-size:12.5px;font-weight:600;color:#424245}
.rgt-chips i{width:7px;height:7px;border-radius:50%}
.rgt-btn{flex:none;display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 20px;border-radius:14px;background:#111;color:#fff;font-weight:750;font-size:15px;white-space:nowrap}
@media(max-width:760px){.rgt{flex-direction:column;align-items:stretch}.rgt-btn{justify-content:center}}
`;
