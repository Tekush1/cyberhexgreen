import { Bug, Check, FileText, FlaskConical, Globe, Scale, Search, ShieldCheck, Target, Trophy } from 'lucide-react';

/* Drawings for /bug-bounty-roadmap (src/pages/BugBountyRoadmapPage.tsx): plain HTML and CSS with scoped class names,
   each carrying its own styles. Same look as the /what-is-a-ctf drawings. Motion stops for reduced motion.
   The report in the hero is an illustration: no real program, amount or person. */

/** Hero art: a bug report moving through triage, with the bug tile and a Hall of Fame notice. */
export const BountyArt = () => (
  <div className="bba" aria-hidden="true">
    <style>{ART_CSS}</style>
    <span className="bba-bug"><Bug size={34} strokeWidth={1.8} /></span>
    <div className="bba-toast">
      <span className="bba-tr"><Trophy size={15} strokeWidth={2.4} /></span>
      <span><b>Report accepted</b><small>Added to the Hall of Fame</small></span>
    </div>
    <div className="bba-card">
      <div className="bba-top"><span className="bba-chip">Broken access control</span><span className="bba-sev">High</span></div>
      <p className="bba-title">User A can open user B&apos;s invoices</p>
      <p className="bba-desc">In scope · test accounts only · steps to reproduce attached</p>
      <ol className="bba-steps">
        {['Submitted', 'Triaged', 'Fixed', 'Rewarded'].map((t, i) => (
          <li key={t} style={{ animationDelay: `${0.6 + i * 0.55}s` }}><span><Check size={12} strokeWidth={3.2} /></span>{t}</li>
        ))}
      </ol>
    </div>
  </div>
);

const ART_CSS = `
.bba{position:relative;width:360px;height:352px;max-width:100%;margin:0 auto}
.bba::before{content:'';position:absolute;left:50%;top:50%;width:330px;height:330px;margin:-165px 0 0 -165px;border-radius:50%;
  background:radial-gradient(circle at 50% 50%,#fff 0%,#fff 38%,#f6f6f8 70%,rgba(255,255,255,0) 71%)}
.bba-bug{position:absolute;left:12px;top:8px;width:76px;height:76px;border-radius:24px;display:grid;place-items:center;color:#fff;transform:rotate(-8deg);
  background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 22px 44px -18px rgba(225,29,72,.6),0 8px 18px -10px rgba(0,0,0,.25)}
.bba-toast{position:absolute;right:0;top:26px;display:flex;align-items:center;gap:10px;padding:11px 14px 11px 11px;border-radius:18px;background:#fff;
  border:1px solid #ececf0;box-shadow:0 18px 36px -24px rgba(0,0,0,.4);animation:bba-in .5s cubic-bezier(.2,.8,.2,1) 2.9s both}
.bba-tr{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#fff4e5;color:#b45309}
.bba-toast b{display:block;font-size:13px;font-weight:750;color:#1d1d1f;letter-spacing:-.01em}
.bba-toast small{display:block;font-size:11.5px;color:#86868b;margin-top:1px}
.bba-card{position:absolute;left:28px;right:10px;bottom:16px;padding:20px 20px 18px;border-radius:24px;background:#fff;border:1px solid #ececf0;
  box-shadow:0 30px 60px -34px rgba(0,0,0,.45)}
.bba-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.bba-chip{font-size:11.5px;font-weight:700;color:#1d1d1f;background:#f5f5f7;border-radius:999px;padding:5px 10px}
.bba-sev{font-size:11.5px;font-weight:750;color:#be123c;background:#fff1f2;border-radius:999px;padding:5px 10px}
.bba-title{margin:12px 0 4px;font-size:16.5px;font-weight:780;letter-spacing:-.02em;color:#1d1d1f;line-height:1.25}
.bba-desc{margin:0;font-size:12.5px;color:#6e6e73;line-height:1.4}
.bba-steps{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.bba-steps li{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;font-weight:650;color:#6e6e73;opacity:.35;animation:bba-on .4s ease both}
.bba-steps span{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#1d1d1f;color:#fff}
.bba-steps li:last-child span{background:#e11d48}
@keyframes bba-in{from{opacity:0;transform:translateY(-8px) scale(.96)}to{opacity:1;transform:none}}
@keyframes bba-on{to{opacity:1;color:#1d1d1f}}
@media (prefers-reduced-motion:reduce){.bba-toast,.bba-steps li{animation:none;opacity:1}}
`;

/** The seven steps of the roadmap, as a path. Labels match the step sections of src/content/bugBountyRoadmap.ts. */
const STEPS = [
  { Icon: Globe, t: 'Web basics', d: 'HTTP, cookies, APIs', id: 'step-1-web-basics' },
  { Icon: Bug, t: 'Vulnerabilities', d: 'OWASP Top 10:2025', id: 'step-2-vulnerabilities' },
  { Icon: FlaskConical, t: 'Practise', d: 'Free labs and CTFs', id: 'step-3-practise' },
  { Icon: Scale, t: 'Rules and law', d: 'Scope, safe harbour', id: 'step-4-rules' },
  { Icon: Target, t: 'First program', d: 'Platform and target', id: 'step-5-platforms' },
  { Icon: Search, t: 'Hunt', d: 'One method, one app', id: 'step-6-method' },
  { Icon: FileText, t: 'Report', d: 'Clear, proven impact', id: 'step-7-report' },
] as const;

const BountyRoadmap = () => (
  <div className="bbr">
    <style>{MAP_CSS}</style>
    <ol className="bbr-path">
      {STEPS.map(({ Icon, t, d, id }, i) => (
        <li key={id}>
          <a href={`#${id}`} className="bbr-step">
            <span className="bbr-n">{i + 1}</span>
            <span className="bbr-ic"><Icon size={20} strokeWidth={1.9} aria-hidden /></span>
            <b>{t}</b>
            <small>{d}</small>
          </a>
        </li>
      ))}
    </ol>
    <p className="bbr-end"><ShieldCheck size={16} aria-hidden />First valid report, then repeat and go deeper</p>
  </div>
);

const MAP_CSS = `
.bbr{padding:22px 16px 18px;border-radius:24px;background:#f5f5f7}
.bbr-path{list-style:none;margin:0;padding:0;display:grid;gap:10px;position:relative;grid-template-columns:1fr}
@media(min-width:720px){.bbr-path{grid-template-columns:repeat(7,minmax(0,1fr));gap:8px}
  .bbr-path::before{content:'';position:absolute;left:7%;right:7%;top:30px;border-top:2px dashed #d2d2d7}}
.bbr-path li{position:relative}
.bbr-step{position:relative;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:12px;align-items:center;
  padding:12px 14px;border-radius:16px;background:#fff;border:1px solid #ececf0;text-decoration:none;color:#1d1d1f;transition:transform .15s,box-shadow .15s}
.bbr-step:hover{transform:translateY(-2px);box-shadow:0 14px 28px -20px rgba(0,0,0,.35)}
.bbr-step:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}
.bbr-n{position:absolute;right:10px;top:8px;font-size:11px;font-weight:750;color:#a1a1a6}
.bbr-ic{grid-row:1/3;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:#1d1d1f;color:#fff}
.bbr-path li:last-child .bbr-ic{background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%)}
.bbr-step b{font-size:14px;font-weight:760;letter-spacing:-.01em}
.bbr-step small{font-size:12px;color:#6e6e73;line-height:1.3}
@media(min-width:720px){.bbr-step{grid-template-columns:1fr;justify-items:center;text-align:center;row-gap:4px;padding:12px 6px 14px;background:transparent;border-color:transparent}
  .bbr-step:hover{background:#fff;border-color:#ececf0}
  .bbr-ic{grid-row:auto;width:44px;height:44px;margin-bottom:6px;box-shadow:0 0 0 6px #f5f5f7}
  .bbr-n{position:static;order:-1;margin-bottom:4px}
  .bbr-step b{font-size:13.5px}.bbr-step small{font-size:11.5px}}
.bbr-end{display:flex;align-items:center;justify-content:center;gap:7px;margin:14px 0 0;font-size:13px;font-weight:650;color:#1d1d1f;text-align:center}
.bbr-end svg{color:#15803d;flex:none}
@media (prefers-reduced-motion:reduce){.bbr-step{transition:none}}
`;

export const BOUNTY_FIGURES = { 'bounty-roadmap': BountyRoadmap } as const;
