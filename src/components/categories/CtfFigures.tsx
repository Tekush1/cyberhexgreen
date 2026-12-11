import { ArrowUp, Bug, Check, Code2, FileText, Fingerprint, Flag, Globe, Lock, Crosshair, Search, Trophy } from 'lucide-react';

/* Drawings for /what-is-a-ctf (src/pages/WhatIsCtfPage.tsx): plain HTML and CSS with scoped class names, each carrying
   its own styles, so the category pages that share the layout are not affected. Motion stops for reduced motion. */

const FLAG = 'CTF{y0u_f0und_1t}'; // 17 characters: the typing animation below is 17 steps of 1ch

/** Hero art: a challenge card with a flag being submitted, and the scoreboard notice that follows. */
export const FlagArt = () => (
  <div className="cfa" aria-hidden="true">
    <style>{ART_CSS}</style>
    <span className="cfa-flag"><Flag size={34} strokeWidth={1.8} /></span>
    <div className="cfa-toast">
      <span className="cfa-up"><ArrowUp size={16} strokeWidth={2.6} /></span>
      <span><b>Your team is now #3</b><small>Scoreboard · 1,950 pts</small></span>
    </div>
    <div className="cfa-card">
      <div className="cfa-top"><span className="cfa-chip">Web</span><span className="cfa-pts">200 pts</span></div>
      <p className="cfa-title">Hidden in plain sight</p>
      <p className="cfa-desc">The flag is somewhere on this practice page.</p>
      <div className="cfa-input"><span className="cfa-type">{FLAG}</span><span className="cfa-caret" /></div>
      <div className="cfa-row">
        <span className="cfa-btn">Submit flag</span>
        <span className="cfa-ok"><Check size={15} strokeWidth={3} />Correct! +200</span>
      </div>
    </div>
  </div>
);

const ART_CSS = `
.cfa{position:relative;width:360px;height:352px;max-width:100%;margin:0 auto}
.cfa::before{content:'';position:absolute;left:50%;top:50%;width:330px;height:330px;margin:-165px 0 0 -165px;border-radius:50%;
  background:radial-gradient(circle at 50% 50%,#fff 0%,#fff 38%,#f6f6f8 70%,rgba(255,255,255,0) 71%)}
.cfa-flag{position:absolute;left:12px;top:8px;width:76px;height:76px;border-radius:24px;display:grid;place-items:center;color:#fff;transform:rotate(-8deg);
  background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 22px 44px -18px rgba(225,29,72,.6),0 8px 18px -10px rgba(0,0,0,.25)}
.cfa-toast{position:absolute;right:0;top:26px;display:flex;align-items:center;gap:10px;padding:11px 14px 11px 11px;border-radius:18px;background:#fff;
  border:1px solid #ececf0;box-shadow:0 18px 36px -24px rgba(0,0,0,.4);animation:cfa-in .5s cubic-bezier(.2,.8,.2,1) 3s both}
.cfa-up{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#e8f7ee;color:#15803d}
.cfa-toast b{display:block;font-size:13px;font-weight:750;color:#1d1d1f;letter-spacing:-.01em}
.cfa-toast small{display:block;margin-top:1px;font-size:11.5px;font-weight:600;color:#86868b}
.cfa-card{position:absolute;left:30px;right:30px;bottom:4px;padding:18px 18px 16px;border-radius:24px;background:#fff;border:1px solid #ececf0;
  box-shadow:0 1px 2px rgba(0,0,0,.04),0 30px 60px -30px rgba(0,0,0,.42);animation:cfa-float 6s ease-in-out infinite}
.cfa-top{display:flex;justify-content:space-between;align-items:center}
.cfa-chip{padding:4px 10px;border-radius:999px;background:#fff1f3;color:#e11d48;font-size:12px;font-weight:720}
.cfa-pts{font-size:12.5px;font-weight:700;color:#86868b}
.cfa-title{margin:12px 0 4px;font-size:17px;font-weight:780;letter-spacing:-.015em;color:#1d1d1f}
.cfa-desc{margin:0;font-size:13px;line-height:1.45;color:#6e6e73}
.cfa-input{margin-top:14px;display:flex;align-items:center;height:42px;padding:0 12px;border-radius:12px;border:1.5px solid #d2d2d7;background:#fbfbfd;
  font:600 13.5px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#1d1d1f;overflow:hidden}
.cfa-type{display:inline-block;overflow:hidden;white-space:nowrap;width:17ch;animation:cfa-type 1.5s steps(17,end) .7s both}
.cfa-caret{flex:none;width:2px;height:18px;margin-left:2px;background:#e11d48;animation:cfa-blink 1s steps(1) infinite}
.cfa-row{margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.cfa-btn{display:inline-flex;align-items:center;height:34px;padding:0 15px;border-radius:999px;background:#111317;color:#fff;font-size:12.5px;font-weight:680}
.cfa-ok{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:740;color:#15803d;animation:cfa-in .4s ease 2.4s both}
@keyframes cfa-type{from{width:0}to{width:17ch}}
@keyframes cfa-blink{50%{opacity:0}}
@keyframes cfa-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes cfa-float{50%{transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){.cfa-type,.cfa-ok,.cfa-toast,.cfa-card,.cfa-caret{animation:none}}
`;

const STEPS = [
  { Icon: FileText, t: 'Read the challenge', d: 'A task, a file or a link' },
  { Icon: Search, t: 'Investigate', d: 'Code, files, websites, clues' },
  { Icon: Flag, t: 'Find the flag', d: FLAG },
  { Icon: Trophy, t: 'Submit and score', d: 'Points on the scoreboard' },
];

/** How one challenge goes: four steps in a row (a column on phones). */
const FlagFlow = () => (
  <>
    <style>{FLOW_CSS}</style>
    <ol className="cff">
      {STEPS.map((s, i) => (
        <li key={s.t} className={i === 2 ? 'cff-step cff-hl' : 'cff-step'}>
          <span className="cff-ic"><s.Icon size={21} strokeWidth={1.9} aria-hidden /></span>
          <span className="cff-n">Step {i + 1}</span>
          <b>{s.t}</b>
          <span className={i === 2 ? 'cff-d cff-mono' : 'cff-d'}>{s.d}</span>
        </li>
      ))}
    </ol>
  </>
);

const FLOW_CSS = `
.cff{list-style:none;margin:0;padding:4px 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px;font-family:Inter,'Archivo',system-ui,sans-serif}
.cff-step{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px;padding:18px 10px 16px;border-radius:20px;
  background:#fff;border:1px solid #ececf0;box-shadow:0 14px 30px -26px rgba(0,0,0,.35)}
.cff-step:not(:last-child)::after{content:'';position:absolute;right:-16px;top:50%;width:9px;height:9px;margin-top:-5px;border-top:2px solid #c7c7cc;border-right:2px solid #c7c7cc;transform:rotate(45deg)}
.cff-ic{width:44px;height:44px;margin-bottom:6px;border-radius:14px;display:grid;place-items:center;background:#111317;color:#fff}
.cff-hl .cff-ic{background:linear-gradient(150deg,#ff4d6d,#e11d48 60%,#be123c);box-shadow:0 12px 24px -12px rgba(225,29,72,.7)}
.cff-n{font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#a1a1a6}
.cff-step b{font-size:15px;line-height:1.3;font-weight:720;color:#1d1d1f}
.cff-d{font-size:13px;line-height:1.45;color:#6e6e73}
.cff-mono{margin-top:2px;padding:3px 7px;border-radius:7px;background:#fff1f3;color:#be123c;font:600 11.5px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;word-break:break-all}
@keyframes cff-hop{0%,40%,100%{transform:none}20%{transform:translateY(-4px)}}
.cff-ic{animation:cff-hop 2.8s ease-in-out infinite}
.cff-step:nth-child(2) .cff-ic{animation-delay:.7s}.cff-step:nth-child(3) .cff-ic{animation-delay:1.4s}.cff-step:nth-child(4) .cff-ic{animation-delay:2.1s}
@media (prefers-reduced-motion:reduce){.cff-ic{animation:none}}
@media(max-width:560px){
  .cff{grid-template-columns:1fr;gap:18px}
  .cff-step{display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:14px;row-gap:3px;align-items:center;text-align:left;padding:14px 16px}
  .cff-ic{grid-row:1 / span 2;margin:0}
  .cff-n{display:none}
  .cff-step b,.cff-d{grid-column:2}
  .cff-mono{justify-self:start;margin:0}
  .cff-step:not(:last-child)::after{right:auto;left:34px;top:auto;bottom:-14px;margin:0;transform:rotate(135deg)}
}
`;

const BOARD = [
  { name: 'Web', Icon: Globe, solved: [100, 200] },
  { name: 'Crypto', Icon: Lock, solved: [100] },
  { name: 'Forensics', Icon: Fingerprint, solved: [100, 200, 300], wideOnly: true },
  { name: 'Reverse', Icon: Code2, solved: [], wideOnly: true },
  { name: 'PWN', Icon: Bug, solved: [100] },
  { name: 'OSINT', Icon: Crosshair, solved: [100, 200] },
];
const POINTS = [100, 200, 300, 400];
const total = (cols: typeof BOARD) => cols.reduce((s, c) => s + c.solved.reduce((a, b) => a + b, 0), 0).toLocaleString('en-US');

/** A Jeopardy board: categories across the top, points down the side, solved tiles in green.
    Phones show four of the six columns, with the total for those four. */
const CtfBoard = () => (
  <>
    <style>{BOARD_CSS}</style>
    <div className="cgb" role="img" aria-label="A Jeopardy CTF board with six categories (web, crypto, forensics, reverse, PWN and OSINT) and challenges worth 100 to 400 points. Solved challenges are green.">
      <div className="cgb-head" aria-hidden="true">
        <span>Challenges</span>
        <span className="cgb-score">Your team · <b className="cgb-w">{total(BOARD)}</b><b className="cgb-n">{total(BOARD.filter((c) => !c.wideOnly))}</b> pts</span>
      </div>
      <div className="cgb-grid" aria-hidden="true">
        {BOARD.map((c) => (
          <div key={c.name} className={c.wideOnly ? 'cgb-col cgb-wo' : 'cgb-col'}>
            <span className="cgb-cat"><c.Icon size={15} strokeWidth={2} />{c.name}</span>
            {POINTS.map((pt) => {
              const done = c.solved.includes(pt);
              return <span key={pt} className={done ? 'cgb-tile cgb-done' : 'cgb-tile'}>{done && <Check size={13} strokeWidth={3} />}{pt}</span>;
            })}
          </div>
        ))}
      </div>
    </div>
  </>
);

const BOARD_CSS = `
.cgb{font-family:Inter,'Archivo',system-ui,sans-serif;padding:2px 0}
.cgb-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 2px 12px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
.cgb-score{letter-spacing:.02em;text-transform:none;font-size:13px;font-weight:650;color:#6e6e73}
.cgb-score b{color:#15803d;font-weight:780;font-variant-numeric:tabular-nums}
.cgb-n{display:none}
.cgb-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.cgb-col{display:grid;gap:8px;align-content:start}
.cgb-cat{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 4px 9px;border-radius:13px;background:#111317;color:#fff;font-size:12.5px;font-weight:700;text-align:center}
.cgb-cat svg{color:#ff8fa3}
.cgb-tile{display:flex;align-items:center;justify-content:center;gap:4px;height:44px;border-radius:12px;border:1px solid #e5e5ea;background:#fff;
  font-size:15px;font-weight:760;color:#1d1d1f;font-variant-numeric:tabular-nums}
.cgb-done{background:#e8f7ee;border-color:#b7e4c7;color:#15803d}
@media(max-width:560px){
  .cgb-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
  .cgb-col{gap:7px}
  .cgb-wo,.cgb-w{display:none}
  .cgb-n{display:inline}
  .cgb-tile{height:40px;font-size:14px}
}
`;

export const CTF_FIGURES = { 'flag-flow': FlagFlow, 'ctf-board': CtfBoard } as const;
