import { Check, Server, Cloud, X } from 'lucide-react';

/* Hero art for /ctfd-alternatives: a small "hosted vs self-hosted" comparison card. Generic labels only (no vendor
   logos or names), scoped CSS, decorative. */

const ROWS: [string, boolean, boolean][] = [
  ['Servers run for you', true, false],
  ['Free software', false, true],
  ['Full control of the code', false, true],
  ['No on-call during the event', true, false],
];

export const CompareArt = () => (
  <div className="ca" aria-hidden="true">
    <style>{CSS}</style>
    <div className="ca-card">
      <div className="ca-head"><span /><span><Cloud size={15} strokeWidth={2.4} />Hosted</span><span><Server size={15} strokeWidth={2.4} />Self-hosted</span></div>
      {ROWS.map(([label, a, b]) => (
        <div key={label} className="ca-row">
          <span className="ca-l">{label}</span>
          <span className={a ? 'ca-y' : 'ca-n'}>{a ? <Check size={15} strokeWidth={3} /> : <X size={15} strokeWidth={3} />}</span>
          <span className={b ? 'ca-y' : 'ca-n'}>{b ? <Check size={15} strokeWidth={3} /> : <X size={15} strokeWidth={3} />}</span>
        </div>
      ))}
    </div>
    <div className="ca-tag"><b>8 platforms</b><small>Prices checked Dec 2026</small></div>
  </div>
);

const CSS = `
.ca{position:relative;width:350px;max-width:100%;height:320px;margin:0 auto;display:grid;place-items:center}
.ca-card{width:326px;max-width:94%;border-radius:26px;background:#fff;border:1px solid #ececf0;box-shadow:0 30px 60px -36px rgba(0,0,0,.45);overflow:hidden;transform:rotate(-2.5deg)}
.ca-head,.ca-row{display:grid;grid-template-columns:1fr 72px 100px;align-items:center;gap:6px;padding:11px 16px}
.ca-head{background:#1d1d1f;color:#fff;font-size:12px;font-weight:800}
.ca-head span{white-space:nowrap;display:inline-flex;align-items:center;gap:5px;justify-content:center}
.ca-row{border-top:1px solid #f0f0f3;font-size:12.5px;font-weight:650;color:#1d1d1f}
.ca-row > span:not(.ca-l){display:grid;place-items:center;width:26px;height:26px;border-radius:9px;margin:0 auto}
.ca-y{background:#dcfce7;color:#15803d}.ca-n{background:#f5f5f7;color:#a1a1a6}
.ca-tag{position:absolute;right:-6px;bottom:-30px;padding:11px 14px;border-radius:18px;background:#fff;border:1px solid #ececf0;box-shadow:0 18px 36px -24px rgba(0,0,0,.4)}
.ca-tag b{display:block;font-size:13px;color:#1d1d1f}.ca-tag small{display:block;font-size:11.5px;color:#86868b}
`;
