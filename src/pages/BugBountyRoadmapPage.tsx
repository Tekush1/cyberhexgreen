import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, ArrowUpRight, Award, BookOpen, Bug, Code2, Flag, GraduationCap, IndianRupee, Route, ShieldCheck, Wrench } from 'lucide-react';
import page from '../content/bugBountyRoadmap';
import { ArticleView } from '../components/categories/ArticleView';
import { BountyArt } from '../components/categories/BountyFigures';
import { certifications } from '../data/pentest';

/* /bug-bounty-roadmap: a beginner's bug bounty roadmap. Text in src/content/bugBountyRoadmap.ts, layout shared with
   /what-is-a-ctf and the CTF category pages (src/components/categories/ArticleView.tsx). In place of the Beyond the Earth box
   it shows what CyberHx offers for practice (prices from src/data/pentest.ts), and in place of the category cards, related guides. */

const PATH = '/bug-bounty-roadmap';
const usd = (code: string) => certifications.find((c) => c.code === code)?.usd;

type Card = { Icon: LucideIcon; tag: string; title: string; text: string; to: string; cta: string };

const OFFERS: Card[] = [
  { Icon: GraduationCap, tag: `Beginner · USD ${usd('CAPT')} · 1 year`, title: 'CAPT certification', text: 'Guided modules, then 14 daily hands-on lab assessments and a 6-hour final exam.', to: '/capt', cta: 'See CAPT' },
  { Icon: Award, tag: `Advanced · USD ${usd('CPPT')}`, title: 'CPPT certification', text: 'Advanced web exploitation, privilege escalation, Active Directory and professional reporting.', to: '/cppt', cta: 'See CPPT' },
  { Icon: Flag, tag: 'Free CTF · 27 Feb 2027', title: 'Beyond the Earth 2027', text: 'Our free 12-hour online CTF for teams of 1 to 4, with a web exploitation category.', to: '/beyond-the-earth?registrationform', cta: 'Register free' },
  { Icon: Bug, tag: 'Your first real report', title: 'CyberHx disclosure program', text: 'Report a bug in CyberHx sites. No money, but a Hall of Fame place and a researcher certificate.', to: '/responsible-disclosure', cta: 'Read the policy' },
];

const GUIDES: Card[] = [
  { Icon: Flag, tag: 'Guide', title: 'What is CTF?', text: 'How Capture the Flag competitions work, and why they are the safest practice.', to: '/what-is-a-ctf', cta: '' },
  { Icon: Code2, tag: 'CTF category', title: 'Web exploitation', text: 'The web bug types behind most bug bounty reports, explained simply.', to: '/ctf-categories/web-exploitation', cta: '' },
  { Icon: Wrench, tag: 'Guide', title: 'Pentest tools', text: 'What the main security testing tool types do and when to use them.', to: '/pentest-tools', cta: '' },
  { Icon: BookOpen, tag: 'Guide', title: 'How to start CTF', text: 'A step-by-step start for your first CTF event.', to: '/how-to-start-ctf', cta: '' },
  { Icon: ShieldCheck, tag: 'Exam guide', title: 'CAPT exam', text: 'How the 14 daily labs and the 6-hour final exam work.', to: '/capt-exam', cta: '' },
  { Icon: IndianRupee, tag: 'Guide', title: 'Penetration testing cost', text: 'What companies pay for a pentest, and what affects the price.', to: '/penetration-testing-cost', cta: '' },
];

const Promo = () => (
  <section id="practise-with-cyberhx" aria-labelledby="bbp-h" className="bbp">
    <style>{CSS}</style>
    <p className="bbp-eyebrow">Practise with CyberHx</p>
    <h2 id="bbp-h" className="bbp-h">Follow this roadmap with CyberHx</h2>
    <p className="bbp-lead">{page.inEvent}</p>
    <ul className="bbp-grid">
      {OFFERS.map(({ Icon, tag, title, text, to, cta }) => (
        <li key={title}>
          <Link to={to} className="bbp-card">
            <span className="bbp-ic"><Icon size={20} aria-hidden /></span>
            <span className="bbp-tag">{tag}</span>
            <span className="bbp-t">{title}</span>
            <span className="bbp-d">{text}</span>
            <span className="bbp-go">{cta} <ArrowRight size={15} aria-hidden /></span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

const Guides = () => (
  <section aria-labelledby="cg-more-h" className="cg-more">
    <div className="cg-row">
      <h2 id="cg-more-h" className="cg-h2">Keep learning</h2>
      <Link to="/learn" className="cg-textlink">All guides <ArrowRight size={15} aria-hidden /></Link>
    </div>
    <ul className="cg-cats">
      {GUIDES.map(({ Icon, tag, title, text, to }) => (
        <li key={to}>
          <Link to={to} className="cg-cat">
            <span className="cg-cat-ic"><Icon size={20} aria-hidden /></span>
            <span className="cg-cat-t">{title}<small>{tag}</small></span>
            <span className="cg-cat-d">{text}</span>
            <ArrowUpRight className="cg-cat-go" size={17} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default function BugBountyRoadmapPage() {
  return (
    <ArticleView
      p={page}
      path={PATH}
      crumbs={[{ label: 'Home', to: '/', ld: 'CyberHx' }, { label: 'Guides', to: '/learn' }, { label: 'Bug bounty roadmap' }]}
      eyebrow={{ Icon: Route, text: 'Bug bounty · Beginner roadmap' }}
      art={<BountyArt />}
      about="Bug bounty program"
      event={{ eyebrow: '', title: '', toc: 'Practise with CyberHx' }}
      more={{ title: '', cats: [] }}
      cta={(
        <div className="cg-btns">
          <a href="#roadmap" className="cg-btn">See the 7 steps <ArrowRight size={17} aria-hidden /></a>
          <Link to="/certifications" className="cg-btn cg-btn-ghost"><GraduationCap size={17} aria-hidden />Practise on the Pentest Lab</Link>
        </div>
      )}
      promo={{ id: 'practise-with-cyberhx', node: <Promo /> }}
      moreNode={<Guides />}
    />
  );
}

const CSS = `
.bbp{scroll-margin-top:100px;margin:4px 0 56px;padding:28px 22px 26px;border-radius:28px;border:1px solid #ececf0;background:#fff}
@media(min-width:640px){.bbp{padding:34px 32px 32px}}
.bbp-eyebrow{margin:0;font-size:12.5px;font-weight:750;letter-spacing:.1em;text-transform:uppercase;color:#e11d48}
.bbp-h{margin:8px 0 10px;font-size:clamp(24px,2.8vw,30px);line-height:1.12;letter-spacing:-.03em;font-weight:790;color:#1d1d1f}
.bbp-lead{margin:0 0 20px;font-size:16px;line-height:1.6;color:#424245}
.bbp-grid{list-style:none;margin:0;padding:0;display:grid;gap:12px}
@media(min-width:640px){.bbp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.bbp-card{height:100%;display:flex;flex-direction:column;gap:6px;padding:18px 18px 16px;border-radius:20px;background:#f5f5f7;color:#1d1d1f;text-decoration:none;
  border:1px solid transparent;transition:transform .15s,box-shadow .15s,background .15s}
.bbp-card:hover{background:#fff;border-color:#ececf0;transform:translateY(-2px);box-shadow:0 18px 36px -26px rgba(0,0,0,.4)}
.bbp-card:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}
.bbp-ic{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:#1d1d1f;color:#fff;margin-bottom:6px}
.bbp-grid li:nth-child(3) .bbp-ic,.bbp-grid li:nth-child(4) .bbp-ic{background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%)}
.bbp-tag{font-size:12px;font-weight:700;color:#6e6e73}
.bbp-t{font-size:17px;font-weight:770;letter-spacing:-.02em}
.bbp-d{font-size:14px;line-height:1.5;color:#424245;flex:1}
.bbp-go{display:inline-flex;align-items:center;gap:5px;margin-top:6px;font-size:14px;font-weight:700;color:#1d1d1f}
@media (prefers-reduced-motion:reduce){.bbp-card{transition:none}}
`;
