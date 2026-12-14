import { AtSign, Handshake, Trophy } from 'lucide-react';

/* Hero art for /partnership (src/pages/PartnershipPage.tsx): the three Pentest Lab vouchers fanned out, with a
   "post published" notice. Plain HTML and CSS with scoped class names, same look as the /bug-bounty-roadmap art.
   An illustration only: no real event or team. Motion stops for reduced motion. */

const TICKETS = [
  { place: '3rd place team', amount: '50', cls: 'pa-t3' },
  { place: '2nd place team', amount: '80', cls: 'pa-t2' },
  { place: '1st place team', amount: '100', cls: 'pa-t1' },
];

export const PartnerArt = () => (
  <div className="pa" aria-hidden="true">
    <style>{CSS}</style>
    <span className="pa-mark"><Handshake size={34} strokeWidth={1.8} /></span>
    {TICKETS.map((t) => (
      <div key={t.cls} className={`pa-ticket ${t.cls}`}>
        <div className="pa-l">
          <span className="pa-place"><Trophy size={13} strokeWidth={2.4} />{t.place}</span>
          <span className="pa-amt"><small>USD</small>{t.amount}</span>
          <span className="pa-what">Pentest Lab voucher</span>
        </div>
        <div className="pa-r"><span>CYBERHX</span></div>
      </div>
    ))}
    <div className="pa-toast">
      <span className="pa-at"><AtSign size={15} strokeWidth={2.4} /></span>
      <span><b>Partner post published</b><small>Tagged @cyberhx__ · @cyberhxofficial</small></span>
    </div>
  </div>
);

const CSS = `
.pa{position:relative;width:360px;height:352px;max-width:100%;margin:0 auto}
.pa::before{content:'';position:absolute;left:50%;top:50%;width:330px;height:330px;margin:-165px 0 0 -165px;border-radius:50%;
  background:radial-gradient(circle at 50% 50%,#fff 0%,#fff 38%,#f6f6f8 70%,rgba(255,255,255,0) 71%)}
.pa-mark{position:absolute;left:10px;top:6px;z-index:4;width:76px;height:76px;border-radius:24px;display:grid;place-items:center;color:#fff;transform:rotate(-8deg);
  background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 22px 44px -18px rgba(225,29,72,.6),0 8px 18px -10px rgba(0,0,0,.25)}
.pa-ticket{position:absolute;left:50%;top:50%;width:268px;height:96px;margin:-48px 0 0 -134px;display:flex;border-radius:20px;overflow:hidden;
  background:#fff;border:1px solid #ececf0;box-shadow:0 26px 48px -30px rgba(0,0,0,.45);animation:pa-in .6s cubic-bezier(.2,.8,.2,1) both}
.pa-t3{transform:translate(18px,-90px) rotate(4deg);animation-delay:.1s}
.pa-t2{transform:translate(8px,-18px) rotate(1.5deg);animation-delay:.3s}
.pa-t1{transform:translate(-4px,54px) rotate(-2.5deg);animation-delay:.5s;background:#1d1d1f;border-color:#1d1d1f}
.pa-l{flex:1;padding:12px 16px;display:flex;flex-direction:column;gap:2px}
.pa-place{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;letter-spacing:.02em;color:#6e6e73}
.pa-amt{font-size:31px;line-height:1;font-weight:800;letter-spacing:-.04em;color:#1d1d1f}
.pa-amt small{font-size:13px;font-weight:700;letter-spacing:0;margin-right:5px;color:#86868b}
.pa-what{font-size:12px;font-weight:600;color:#86868b}
.pa-r{width:46px;border-left:2px dashed #e5e5ea;display:grid;place-items:center;background:#f5f5f7}
.pa-r span{writing-mode:vertical-rl;transform:rotate(180deg);font-size:10.5px;font-weight:800;letter-spacing:.24em;color:#1d1d1f}
.pa-t1 .pa-place,.pa-t1 .pa-what{color:#a1a1a6} .pa-t1 .pa-amt{color:#fff} .pa-t1 .pa-amt small{color:#a1a1a6} .pa-t1 .pa-place svg{color:#facc15}
.pa-t1 .pa-r{background:#2c2c2e;border-left-color:#48484a} .pa-t1 .pa-r span{color:#fff}
.pa-toast{position:absolute;right:0;bottom:2px;z-index:5;display:flex;align-items:center;gap:10px;padding:11px 14px 11px 11px;border-radius:18px;background:#fff;
  border:1px solid #ececf0;box-shadow:0 18px 36px -24px rgba(0,0,0,.4);animation:pa-pop .5s cubic-bezier(.2,.8,.2,1) 1.2s both}
.pa-at{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#ffe4e6;color:#e11d48}
.pa-toast b{display:block;font-size:13px;font-weight:750;color:#1d1d1f;letter-spacing:-.01em}
.pa-toast small{display:block;font-size:11.5px;color:#86868b;margin-top:1px}
@keyframes pa-in{from{opacity:0;margin-top:-40px}to{opacity:1}}
@keyframes pa-pop{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.pa-ticket,.pa-toast{animation:none}}
`;
