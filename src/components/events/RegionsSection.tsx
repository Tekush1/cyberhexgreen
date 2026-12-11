import { useState } from 'react';
import { ArrowRight, Flag, Globe2, Trophy } from 'lucide-react';
import { REGIONS, FINALE_PER_REGION, regionForCode } from '../../data/regions';
import { EVENT_COUNTRIES } from '../../data/eventCountries';
import { flagUrl } from '../../data/countries';

/* Beyond the Earth 2027: how teams reach the Grand Finale. Six regions, the top 10 of each go through.
   Two-round strip, six region cards with flags, and a "find your region" picker.
   Scoped class names (not Tailwind), so the automatic light theme leaves it as designed. */

export const RegionsSection = () => {
  const [code, setCode] = useState('');
  const picked = code ? regionForCode(code) : null;
  const country = EVENT_COUNTRIES.find((c) => c.code === code)?.name;

  return (
    <section aria-labelledby="rgn-h" className="rgn">
      <style>{CSS}</style>
      <p className="rgn-eyebrow">Road to the Grand Finale</p>
      <h2 id="rgn-h" className="rgn-h2">6 regions. One planet. <span>One champion.</span></h2>
      <p className="rgn-sub">Every team plays the same global qualifier. The top {FINALE_PER_REGION} teams of each region win a place in the Grand Finale.</p>

      <div className="rgn-rounds">
        <div className="rgn-round">
          <span className="rgn-round-ic"><Flag size={20} aria-hidden /></span>
          <span><small>Round 01</small><b>Global Qualifier</b><em>27 February 2027 · open to teams worldwide</em></span>
        </div>
        <ArrowRight className="rgn-arrow" size={22} aria-hidden />
        <div className="rgn-round final">
          <span className="rgn-round-ic"><Trophy size={20} aria-hidden /></span>
          <span><small>Round 02</small><b>Grand Finale</b><em>Top {FINALE_PER_REGION} teams from each of the 6 regions · one global champion</em></span>
        </div>
      </div>

      <ul className="rgn-grid">
        {REGIONS.map((r) => (
          <li key={r.id} className={picked?.id === r.id ? 'on' : ''} style={{ ['--rc' as string]: r.color }}>
            <div className="rgn-card-top">
              <h3>{r.name}</h3>
              <span className="rgn-seats">{FINALE_PER_REGION} finale places</span>
            </div>
            <p>{r.summary}</p>
            <div className="rgn-flags">
              {r.flags.map((f) => <img key={f} src={flagUrl(f)} alt="" width={30} height={22} loading="lazy" />)}
              <span aria-hidden>…</span>
            </div>
          </li>
        ))}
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
            ? <>{country} plays in <b style={{ color: picked.color }}>{picked.name}</b>. The top {FINALE_PER_REGION} teams of {picked.name} go to the Grand Finale.</>
            : 'Pick your country to see your region.'}
        </p>
      </div>
    </section>
  );
};

const CSS = `
.rgn{margin-top:64px;font-family:Inter,'Archivo',system-ui,sans-serif;color:#1d1d1f}
.rgn-eyebrow{margin:0;font-size:12.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#86868b}
.rgn-h2{margin:8px 0 0;font-size:clamp(30px,4.6vw,52px);line-height:1.04;letter-spacing:-.04em;font-weight:800}
.rgn-h2 span{background:linear-gradient(90deg,#4f46e5,#2563eb);-webkit-background-clip:text;background-clip:text;color:transparent}
.rgn-sub{margin:14px 0 0;font-size:17px;line-height:1.55;color:#6e6e73;max-width:640px}
.rgn-rounds{display:flex;align-items:stretch;gap:14px;margin-top:28px}
.rgn-round{flex:1;display:flex;gap:14px;align-items:flex-start;padding:18px 20px;border-radius:22px;border:1px solid #e8e8ed;background:#fff}
.rgn-round.final{border-color:#c7c4fb;background:linear-gradient(135deg,#f5f3ff,#eef2ff)}
.rgn-round-ic{flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:#f5f5f7;color:#1d1d1f}
.rgn-round.final .rgn-round-ic{background:#fff;color:#b7791f}
.rgn-round span:last-child{display:flex;flex-direction:column;gap:3px}
.rgn-round small{font-size:11.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#86868b}
.rgn-round b{font-size:18px;letter-spacing:-.02em}.rgn-round em{font-style:normal;font-size:13.5px;color:#6e6e73;line-height:1.45}
.rgn-arrow{flex:none;align-self:center;color:#a1a1a6}
@media(max-width:720px){.rgn-rounds{flex-direction:column}.rgn-arrow{transform:rotate(90deg)}}
.rgn-grid{list-style:none;padding:0;margin:20px 0 0;display:grid;gap:14px;grid-template-columns:1fr}
@media(min-width:640px){.rgn-grid{grid-template-columns:1fr 1fr}}
@media(min-width:1024px){.rgn-grid{grid-template-columns:repeat(3,1fr)}}
.rgn-grid li{position:relative;padding:20px 20px 18px 24px;border-radius:22px;background:#fff;border:1px solid #e8e8ed;box-shadow:0 14px 34px -26px rgba(0,0,0,.35);overflow:hidden;transition:border-color .2s,box-shadow .2s}
.rgn-grid li:before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:4px;border-radius:0 4px 4px 0;background:var(--rc)}
.rgn-grid li.on{border-color:var(--rc);box-shadow:0 0 0 3px color-mix(in srgb,var(--rc) 22%,transparent),0 14px 34px -26px rgba(0,0,0,.35)}
.rgn-card-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.rgn-grid h3{margin:0;font-size:20px;letter-spacing:-.025em;font-weight:800}
.rgn-seats{flex:none;font-size:11.5px;font-weight:700;padding:4px 9px;border-radius:999px;color:var(--rc);background:color-mix(in srgb,var(--rc) 12%,#fff)}
.rgn-grid p{margin:8px 0 0;font-size:13.8px;line-height:1.5;color:#6e6e73;min-height:42px}
.rgn-flags{display:flex;align-items:center;gap:7px;margin-top:14px}
.rgn-flags img{width:30px;height:22px;border-radius:5px;object-fit:cover;box-shadow:0 0 0 1px rgba(0,0,0,.08)}
.rgn-flags span{color:#a1a1a6;font-weight:700}
.rgn-find{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:center;margin-top:16px;padding:18px 20px;border-radius:22px;background:#f5f5f7}
@media(min-width:900px){.rgn-find{grid-template-columns:auto minmax(0,300px) 1fr}}
.rgn-find-ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:#fff;color:#1d1d1f}
.rgn-find-l{display:flex;flex-direction:column;gap:6px;min-width:0}.rgn-find-l b{font-size:14.5px}
.rgn-find-l select{height:44px;border-radius:12px;border:1px solid #d2d2d7;background:#fff;padding:0 12px;font:inherit;font-size:15px;color:#1d1d1f;min-width:0}
.rgn-find-r{margin:0;font-size:14.5px;line-height:1.5;color:#424245;grid-column:1/-1}
@media(min-width:900px){.rgn-find-r{grid-column:auto}}
`;
