import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, ArrowUpRight, ClipboardList, GraduationCap, Handshake, Instagram, Linkedin, Mail, Rocket, Trophy, Users } from 'lucide-react';
import page, { EVENT, FORM_URL } from '../content/campusPartners';
import { PARTNERSHIP_EMAIL, SOCIAL } from '../content/partnership';
import { ArticleView } from '../components/categories/ArticleView';
import { CampusArt } from '../components/categories/CampusArt';

/* /campus-partners: Campus Partner program for Beyond the Earth 2027. Text and terms in src/content/campusPartners.ts;
   layout shared with /partnership (src/components/categories/ArticleView.tsx). */

const PATH = '/campus-partners';
const APPLY = `mailto:${PARTNERSHIP_EMAIL}?subject=Campus%20Partner%3A%20`;

type Card = { Icon: LucideIcon; tag: string; title: string; text: string; href: string };

const CONTACTS: Card[] = [
  { Icon: ClipboardList, tag: 'Apply online', title: 'Campus Partner application form', text: '12 short questions. We reply by email to confirm in writing.', href: FORM_URL },
  { Icon: Mail, tag: 'Or apply by email', title: PARTNERSHIP_EMAIL, text: 'College name, city and country, coordinator\'s name, role and official email, and your logo.', href: APPLY },
  { Icon: Rocket, tag: 'Share with students', title: 'Registration link', text: 'cyberhx.com/beyond-the-earth, free for every team.', href: EVENT.register },
  { Icon: Instagram, tag: 'Tag on Instagram', title: SOCIAL.instagram.handle, text: 'Tag us in your college or club post.', href: SOCIAL.instagram.url },
  { Icon: Linkedin, tag: 'Tag on LinkedIn', title: 'CyberHx', text: 'linkedin.com/company/cyberhx', href: SOCIAL.linkedin.url },
];

const RELATED: { Icon: LucideIcon; tag: string; title: string; text: string; to: string }[] = [
  { Icon: Rocket, tag: 'The event', title: 'Beyond the Earth 2027', text: 'A free 12-hour space security CTF on 27 February 2027.', to: '/beyond-the-earth' },
  { Icon: GraduationCap, tag: 'For universities', title: 'CyberHx for universities', text: 'Campus CTFs, labs and more for colleges.', to: '/universities' },
  { Icon: Users, tag: 'For students', title: 'Campus ambassadors', text: 'Students who bring CyberHx to their campus.', to: '/ambassadors' },
  { Icon: Handshake, tag: 'For organizers', title: 'CTF sponsorship', text: 'Pentest Lab vouchers for CTFs under 1,000 participants.', to: '/partnership' },
];

const Apply = () => (
  <section id="apply" aria-labelledby="kp-h" className="pp">
    <style>{CSS}</style>
    <p className="pp-eyebrow">Apply</p>
    <h2 id="kp-h" className="pp-h">Make your college a Campus Partner</h2>
    <p className="pp-lead">{page.inEvent}</p>
    <ul className="pp-grid">
      {CONTACTS.map(({ Icon, tag, title, text, href }) => (
        <li key={href}>
          <a href={href} className="pp-card" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span className="pp-ic"><Icon size={20} aria-hidden /></span>
            <span className="pp-tag">{tag}</span>
            <span className="pp-t">{title}</span>
            <span className="pp-d">{text}</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

const Related = () => (
  <section aria-labelledby="cg-more-h" className="cg-more">
    <div className="cg-row">
      <h2 id="cg-more-h" className="cg-h2">More from CyberHx</h2>
      <Link to="/events" className="cg-textlink">All events <ArrowRight size={15} aria-hidden /></Link>
    </div>
    <ul className="cg-cats">
      {RELATED.map(({ Icon, tag, title, text, to }) => (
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

export default function CampusPartnersPage() {
  return (
    <ArticleView
      p={page}
      path={PATH}
      crumbs={[{ label: 'Home', to: '/', ld: 'CyberHx' }, { label: 'Beyond the Earth', to: '/beyond-the-earth' }, { label: 'Campus Partners' }]}
      eyebrow={{ Icon: GraduationCap, text: 'Beyond the Earth 2027 · Campus Partners' }}
      art={<CampusArt />}
      about="Capture the flag (cybersecurity)"
      event={{ eyebrow: '', title: '', toc: 'Apply' }}
      more={{ title: '', cats: [] }}
      sourcesTitle="Links"
      cta={(
        <div className="cg-btns">
          <a href={FORM_URL} className="cg-btn" target="_blank" rel="noopener noreferrer"><ClipboardList size={17} aria-hidden />Apply now</a>
          <a href="#the-deal" className="cg-btn cg-btn-ghost"><Trophy size={17} aria-hidden />See the deal</a>
        </div>
      )}
      promo={{ id: 'apply', node: <Apply /> }}
      moreNode={<Related />}
    />
  );
}

const CSS = `
.pp{scroll-margin-top:100px;margin:4px 0 56px;padding:28px 22px 26px;border-radius:28px;border:1px solid #ececf0;background:#fff}
@media(min-width:640px){.pp{padding:34px 32px 32px}}
.pp-eyebrow{margin:0;font-size:12.5px;font-weight:750;letter-spacing:.1em;text-transform:uppercase;color:#e11d48}
.pp-h{margin:8px 0 10px;font-size:clamp(24px,2.8vw,30px);line-height:1.12;letter-spacing:-.03em;font-weight:790;color:#1d1d1f}
.pp-lead{margin:0 0 20px;font-size:16px;line-height:1.6;color:#424245}
.pp-grid{list-style:none;margin:0;padding:0;display:grid;gap:12px}
@media(min-width:640px){.pp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.pp-grid li:first-child{grid-column:1/-1}
.pp-card{height:100%;display:flex;flex-direction:column;gap:6px;padding:18px 18px 16px;border-radius:20px;background:#f5f5f7;color:#1d1d1f;text-decoration:none;
  border:1px solid transparent;transition:transform .15s,box-shadow .15s,background .15s}
.pp-card:hover{background:#fff;border-color:#ececf0;transform:translateY(-2px);box-shadow:0 18px 36px -26px rgba(0,0,0,.4)}
.pp-card:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}
.pp-ic{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:#1d1d1f;color:#fff;margin-bottom:6px}
.pp-grid li:first-child .pp-ic{background:linear-gradient(150deg,#ff4d6d 0%,#e11d48 55%,#be123c 100%)}
.pp-tag{font-size:12px;font-weight:700;color:#6e6e73}
.pp-t{font-size:17px;font-weight:770;letter-spacing:-.02em;word-break:break-word}
.pp-d{font-size:14px;line-height:1.5;color:#424245;flex:1}
@media (prefers-reduced-motion:reduce){.pp-card{transition:none}}
`;
