import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, ArrowUpRight, Award, BookOpen, Flag, Handshake, Instagram, Linkedin, Mail, Scale, ShieldCheck, Trophy } from 'lucide-react';
import page, { PARTNERSHIP_EMAIL, SOCIAL, SPONSORSHIP_EMAIL } from '../content/partnership';
import { ArticleView } from '../components/categories/ArticleView';
import { PartnerArt } from '../components/categories/PartnerArt';

/* /partnership: CyberHx's CTF sponsorship program (Pentest Lab vouchers for CTFs under 1,000 participants).
   Text and terms in src/content/partnership.ts; layout shared with /bug-bounty-roadmap and /what-is-a-ctf
   (src/components/categories/ArticleView.tsx). The box after the article is "Apply", the cards at the end are related guides. */

const PATH = '/partnership';

const XLogo = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

type Contact = { Icon: LucideIcon | typeof XLogo; tag: string; title: string; text: string; href: string };

const CONTACTS: Contact[] = [
  { Icon: Mail, tag: 'Apply for the vouchers', title: PARTNERSHIP_EMAIL, text: 'CTF name, dates, link, organizers, participants and number of web exploitation challenges.', href: `mailto:${PARTNERSHIP_EMAIL}?subject=CTF%20partnership%20request` },
  { Icon: Mail, tag: 'Other sponsorship', title: SPONSORSHIP_EMAIL, text: 'Sponsorship questions that are not about the voucher program.', href: `mailto:${SPONSORSHIP_EMAIL}` },
  { Icon: Instagram, tag: 'Tag on Instagram', title: SOCIAL.instagram.handle, text: 'Tag us in your dedicated post and story.', href: SOCIAL.instagram.url },
  { Icon: XLogo, tag: 'Tag on X (Twitter)', title: SOCIAL.x.handle, text: 'Tag us in your dedicated post.', href: SOCIAL.x.url },
  { Icon: Linkedin, tag: 'Tag on LinkedIn', title: 'CyberHx', text: 'linkedin.com/company/cyberhx', href: SOCIAL.linkedin.url },
];

type Guide = { Icon: LucideIcon; tag: string; title: string; text: string; to: string };

const GUIDES: Guide[] = [
  { Icon: Flag, tag: 'Run it with us', title: 'Host your CTF', text: 'CyberHx organises your CTF end to end, and promotes it to our community.', to: '/host-your-ctf' },
  { Icon: Handshake, tag: 'Guide', title: 'How to get CTF sponsors', text: 'Who to ask, what to offer and an email you can send.', to: '/ctf-sponsorship' },
  { Icon: Scale, tag: 'Template', title: 'CTF rules template', text: 'Rules you can copy for your own event.', to: '/ctf-rules-template' },
  { Icon: ShieldCheck, tag: 'Guide', title: 'CTF anti-cheat', text: 'How to spot flag sharing before you hand out prizes.', to: '/ctf-anti-cheat' },
  { Icon: Award, tag: 'What winners get', title: 'Pentest Lab certifications', text: 'CAPT, CPPT and the MITRE ATT&CK Lab, where the vouchers are used.', to: '/certifications' },
  { Icon: BookOpen, tag: 'Guide', title: 'What is CTF?', text: 'How Capture the Flag competitions work.', to: '/what-is-a-ctf' },
];

const Apply = () => (
  <section id="apply" aria-labelledby="pp-h" className="pp">
    <style>{CSS}</style>
    <p className="pp-eyebrow">Apply</p>
    <h2 id="pp-h" className="pp-h">Partner with CyberHx</h2>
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
      <h2 id="cg-more-h" className="cg-h2">For organizers</h2>
      <Link to="/guides" className="cg-textlink">All CTF guides <ArrowRight size={15} aria-hidden /></Link>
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

export default function PartnershipPage() {
  return (
    <ArticleView
      p={page}
      path={PATH}
      crumbs={[{ label: 'Home', to: '/', ld: 'CyberHx' }, { label: 'Partnership' }]}
      eyebrow={{ Icon: Handshake, text: 'Partnership · CTF sponsorship' }}
      art={<PartnerArt />}
      about="CTF sponsorship"
      event={{ eyebrow: '', title: '', toc: 'Apply' }}
      more={{ title: '', cats: [] }}
      sourcesTitle="Links"
      cta={(
        <div className="cg-btns">
          <a href={`mailto:${PARTNERSHIP_EMAIL}?subject=CTF%20partnership%20request`} className="cg-btn"><Mail size={17} aria-hidden />Apply by email</a>
          <a href="#terms" className="cg-btn cg-btn-ghost"><Trophy size={17} aria-hidden />Read the terms</a>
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
