import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Info, Laptop, MessagesSquare, Trophy, Users } from 'lucide-react';
import { Seo } from '../../features/seo/Seo';
import type { CategoryBlock, CategoryPageData } from '../../content/categories/types';
import { categoryPath, type CtfCategory } from '../../data/ctfCategories';
import { DISCORD_URL } from '../../data/community';
import { FINALE_PATH } from '../../data/regions';
import { Figure } from './Figures';

/* The white article layout shared by the CTF category pages (/ctf-categories/<slug>) and /what-is-a-ctf.
   The text comes from src/content (CategoryPageData); the page passes what differs: breadcrumb, eyebrow, hero art,
   the event box headings and the category grid. White page like the event page, scoped class names (not Tailwind),
   so the automatic light/dark theme leaves it as designed. Plain markup, so the prerendered HTML carries everything. */

const SITE = 'https://cyberhx.com';
const ORG = { '@type': 'Organization', name: 'CyberHx', url: SITE, logo: `${SITE}/cyberhx-logo.png` };
export const HUB = '/ctf-challenge-categories';
const REGISTER = '/beyond-the-earth?registrationform';

/** One breadcrumb step: Home first, the current page last (no `to`). `ld` = the name in structured data, if different. */
export type Crumb = { label: string; to?: string; ld?: string };

export type ArticleViewProps = {
  p: CategoryPageData;
  /** canonical path, e.g. /ctf-categories/gnss */
  path: string;
  crumbs: Crumb[];
  eyebrow: { Icon: LucideIcon; text: ReactNode };
  /** shown beside the hero text on wide screens */
  art: ReactNode;
  /** what the article is about, for structured data */
  about: string;
  /** the Beyond the Earth box: small heading, big heading, its line in "On this page" */
  event: { eyebrow: ReactNode; title: string; toc: string };
  /** the category cards at the end */
  more: { title: string; cats: CtfCategory[] };
  /** optional: other buttons under the hero text (default: register for Beyond the Earth + Discord) */
  cta?: ReactNode;
  /** optional: a box of the page's own in place of the Beyond the Earth box (`id` is its anchor) */
  promo?: { id: string; node: ReactNode };
  /** optional: a section of the page's own in place of the category cards */
  moreNode?: ReactNode;
  /** optional: heading of the links list at the end (default "Sources") */
  sourcesTitle?: string;
};

/** [label](href) and **bold**, nothing else. */
function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) out.push(<strong key={m.index}>{m[3]}</strong>);
    else {
      const [label, href] = [m[1], m[2]];
      out.push(href.startsWith('/')
        ? <Link key={m.index} to={href} className="cg-a">{label}</Link>
        : <a key={m.index} href={href} className="cg-a" target="_blank" rel="noopener noreferrer">{label}</a>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out.map((x, i) => <Fragment key={i}>{x}</Fragment>)}</>;
}

/** The text without markup, for structured data. */
const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');

function Block({ b }: { b: CategoryBlock }) {
  if (b.type === 'p') return <p className="cg-p"><Inline text={b.text} /></p>;
  if (b.type === 'note') return <div className="cg-note"><Info size={19} aria-hidden /><p><Inline text={b.text} /></p></div>;
  if (b.type === 'figure') return <figure className="cg-fig"><Figure id={b.figure} /><figcaption>{b.caption}</figcaption></figure>;
  if (b.type === 'list') {
    const items = b.items.map((x, i) => <li key={i}>{b.ordered && <span className="cg-num">{i + 1}</span>}<span><Inline text={x} /></span></li>);
    return b.ordered ? <ol className="cg-ol">{items}</ol> : <ul className="cg-ul">{items}</ul>;
  }
  return (
    // Phones: each row becomes a small card (first cell = title, the rest labelled with their column name).
    <div className="cg-tw">
      <table className="cg-t">
        <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {b.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} data-label={j ? b.head[j] : undefined}><Inline text={c} /></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function jsonLd(p: CategoryPageData, path: string, crumbs: Crumb[], about: string) {
  const url = SITE + path;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: p.h1,
      description: p.description,
      inLanguage: 'en',
      datePublished: p.updated,
      dateModified: p.updated,
      author: ORG,
      publisher: ORG,
      mainEntityOfPage: url,
      url,
      image: `${SITE}/og-cover.png`,
      keywords: p.keywords.join(', '),
      about: { '@type': 'Thing', name: about },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.ld ?? c.label,
        item: c.to === undefined ? url : c.to === '/' ? SITE : SITE + c.to,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map((x) => ({ '@type': 'Question', name: plain(x.q), acceptedAnswer: { '@type': 'Answer', text: plain(x.a) } })),
    },
  ];
}

const updatedLabel = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function ArticleView({ p, path, crumbs, eyebrow, art, about, event, more, cta, promo, moreNode, sourcesTitle }: ArticleViewProps) {
  const { Icon } = eyebrow;
  const toc = [...p.sections.map((s) => [s.id, s.title]), [promo?.id ?? 'beyond-the-earth', event.toc], ['faq', 'Questions people ask']];

  return (
    <article className="cg">
      <style>{CSS}</style>
      <Seo title={p.metaTitle} description={p.description} path={path} type="article" keywords={p.keywords.join(', ')} jsonLd={jsonLd(p, path, crumbs, about)} />
      <div className="cg-wrap">
        <nav aria-label="Breadcrumb" className="cg-crumbs">
          {crumbs.map((c, i) => (c.to !== undefined
            ? <Fragment key={i}><Link to={c.to}>{c.label}</Link><ChevronRight size={13} aria-hidden /></Fragment>
            : <span key={i} aria-current="page">{c.label}</span>))}
        </nav>

        <header className="cg-hero">
          <div>
            <p className="cg-eyebrow"><span className="cg-mini"><Icon size={15} aria-hidden /></span>{eyebrow.text}</p>
            <h1 className="cg-h1">{p.h1}</h1>
            <p className="cg-lead"><Inline text={p.lead} /></p>
            {cta ?? (
              <div className="cg-btns">
                <Link to={REGISTER} className="cg-btn">Register for Beyond the Earth <ArrowRight size={17} aria-hidden /></Link>
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="cg-btn cg-btn-ghost"><MessagesSquare size={17} aria-hidden />Join the Discord</a>
              </div>
            )}
            <p className="cg-meta">Updated {updatedLabel(p.updated)} · By CyberHx</p>
          </div>
          <div className="cg-art">{art}</div>
        </header>

        <dl className="cg-facts">
          {p.facts.slice(0, 4).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>

        <div className="cg-body">
          <nav className="cg-toc" aria-label="On this page">
            <p>On this page</p>
            <ol>{toc.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ol>
          </nav>

          <div className="cg-main">
            {p.sections.map((s) => (
              <section key={s.id} id={s.id} className="cg-sec">
                <h2 className="cg-h2">{s.title}</h2>
                {s.blocks.map((b, i) => <Block key={i} b={b} />)}
              </section>
            ))}

            {promo ? promo.node : <section id="beyond-the-earth" aria-labelledby="cg-ev-h" className="cg-event">
              <div className="cg-event-media">
                <img src="/events/bte-astronaut.jpg" alt="" loading="lazy" width={1672} height={941} />
                <p aria-hidden><span>Null Origin</span>Beyond the Earth 2027</p>
              </div>
              <div className="cg-event-body">
                <p className="cg-event-eyebrow">{event.eyebrow}</p>
                <h2 id="cg-ev-h" className="cg-event-h">{event.title}</h2>
                <p className="cg-p"><Inline text={p.inEvent} /></p>
                <ul className="cg-event-facts">
                  <li><CalendarDays size={16} aria-hidden />Sat 27 Feb 2027 · 04:30 to 16:30 UTC</li>
                  <li><Users size={16} aria-hidden />Free · teams of 1 to 4</li>
                  <li><Laptop size={16} aria-hidden />All online · just your computer</li>
                  <li><Trophy size={16} aria-hidden />Top teams go to the Grand Finale</li>
                </ul>
                <div className="cg-btns">
                  <Link to={REGISTER} className="cg-btn">Register your team <ArrowRight size={17} aria-hidden /></Link>
                  <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="cg-btn cg-btn-dc"><MessagesSquare size={17} aria-hidden />Join the Discord</a>
                </div>
                <Link to={FINALE_PATH} className="cg-textlink">Road to the Grand Finale <ArrowRight size={15} aria-hidden /></Link>
              </div>
            </section>}

            <section id="faq" className="cg-sec">
              <h2 className="cg-h2">Questions people ask</h2>
              <div className="cg-faq">
                {p.faq.map((f, i) => (
                  <details key={f.q} open={i === 0}>
                    <summary><h3>{f.q}</h3><span aria-hidden>+</span></summary>
                    <p><Inline text={f.a} /></p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>

        {moreNode ?? <section aria-labelledby="cg-more-h" className="cg-more">
          <div className="cg-row">
            <h2 id="cg-more-h" className="cg-h2">{more.title}</h2>
            <Link to={HUB} className="cg-textlink">All CTF categories explained <ArrowRight size={15} aria-hidden /></Link>
          </div>
          <ul className="cg-cats">
            {more.cats.map((c) => {
              const inner = (
                <>
                  <span className="cg-cat-ic"><c.Icon size={20} aria-hidden /></span>
                  <span className="cg-cat-t">{c.name}{!c.page && <small>Guide soon</small>}</span>
                  <span className="cg-cat-d">{c.blurb}</span>
                </>
              );
              return <li key={c.slug}>{c.page ? <Link to={categoryPath(c.slug)} className="cg-cat">{inner}<ArrowUpRight className="cg-cat-go" size={17} aria-hidden /></Link> : <div className="cg-cat cg-cat-off">{inner}</div>}</li>;
            })}
          </ul>
        </section>}

        <section aria-labelledby="cg-src-h" className="cg-src">
          <h2 id="cg-src-h">{sourcesTitle ?? 'Sources'}</h2>
          <ul>{p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ul>
        </section>
      </div>
    </article>
  );
}

const CSS = `
.cg{background:#fff;color:#1d1d1f;padding:96px 0 90px;font-family:Inter,'Archivo',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.cg *{box-sizing:border-box}
.cg-wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.cg-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:13.5px;color:#86868b;padding:8px 2px 0}
.cg-crumbs a{color:#6e6e73;text-decoration:none}.cg-crumbs a:hover{color:#1d1d1f}.cg-crumbs span{color:#1d1d1f}

.cg-hero{margin-top:18px;display:grid;gap:28px;align-items:center;padding:40px 22px 34px;border-radius:32px;border:1px solid #ececf0;
  background:radial-gradient(120% 90% at 100% 0%,#fff1f3 0%,rgba(255,241,243,0) 55%),linear-gradient(180deg,#fff 0%,#fbfbfd 100%)}
@media(min-width:640px){.cg-hero{padding:52px 44px 46px}}
@media(min-width:960px){.cg-hero{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:36px;padding:56px 56px 52px}}
.cg-art{display:none}@media(min-width:960px){.cg-art{display:block}}
.cg-eyebrow{margin:0;display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#86868b}
.cg-mini{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,#ff4d6d,#e11d48 60%,#be123c)}
.cg-h1{margin:16px 0 0;font-size:clamp(36px,5.2vw,58px);line-height:1.03;letter-spacing:-.045em;font-weight:820;text-wrap:balance}
.cg-lead{margin:20px 0 0;max-width:640px;font-size:clamp(17px,1.7vw,20px);line-height:1.6;color:#3a3a3c}
.cg-btns{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:28px}
.cg-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:50px;padding:0 22px;border-radius:999px;background:#111317;color:#fff;
  font-weight:650;font-size:15.5px;text-decoration:none;box-shadow:0 14px 28px -16px rgba(0,0,0,.55);transition:transform .15s,background .15s}
.cg-btn:hover{background:#000;transform:translateY(-1px)}
.cg-btn-ghost{background:#fff;color:#1d1d1f;border:1px solid #d2d2d7;box-shadow:none}.cg-btn-ghost:hover{background:#f5f5f7}
.cg-btn-dc{background:#5865F2;box-shadow:0 14px 28px -16px rgba(70,80,201,.8)}.cg-btn-dc:hover{background:#4650c9}
@media(max-width:520px){.cg-btns .cg-btn{width:100%}}
.cg-meta{margin:22px 0 0;font-size:13.5px;color:#86868b}

.cg-facts{margin:14px 0 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:#ececf0;border:1px solid #ececf0;border-radius:22px;overflow:hidden}
@media(min-width:960px){.cg-facts{grid-template-columns:repeat(4,minmax(0,1fr))}}
.cg-facts div{background:#fff;padding:18px 20px}
.cg-facts dt{font-size:11.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#86868b}
.cg-facts dd{margin:6px 0 0;font-size:15.5px;line-height:1.4;font-weight:680;color:#1d1d1f}

.cg-body{margin-top:56px;display:grid;gap:40px}
@media(min-width:1024px){.cg-body{grid-template-columns:230px minmax(0,1fr);gap:64px}}
.cg-toc{display:none}
@media(min-width:1024px){.cg-toc{display:block;position:sticky;top:104px;align-self:start}}
.cg-toc p{margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#86868b}
.cg-toc ol{list-style:none;margin:0;padding:0 0 0 14px;border-left:1px solid #ececf0;display:grid;gap:10px}
.cg-toc a{font-size:14.5px;line-height:1.4;color:#6e6e73;text-decoration:none}.cg-toc a:hover{color:#1d1d1f}
.cg-main{min-width:0;max-width:780px}
.cg-sec{scroll-margin-top:100px;padding-bottom:52px}
.cg-h2{margin:0 0 18px;font-size:clamp(26px,3.2vw,36px);line-height:1.1;letter-spacing:-.035em;font-weight:790}
.cg-p{margin:0 0 16px;font-size:17px;line-height:1.75;color:#3a3a3c}
.cg strong{color:#1d1d1f;font-weight:700}
.cg-a{color:#0066cc;text-decoration:underline;text-decoration-color:rgba(0,102,204,.35);text-underline-offset:3px}.cg-a:hover{text-decoration-color:#0066cc}
.cg-ul,.cg-ol{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:12px;font-size:17px;line-height:1.7;color:#3a3a3c}
.cg-ul li{position:relative;padding-left:22px}
.cg-ul li::before{content:'';position:absolute;left:3px;top:.72em;width:7px;height:7px;border-radius:50%;background:#e11d48}
.cg-ol li{display:flex;gap:14px}
.cg-num{flex:none;width:28px;height:28px;margin-top:1px;border-radius:50%;display:grid;place-items:center;background:#111317;color:#fff;font-size:13.5px;font-weight:750}
.cg-note{display:flex;gap:12px;margin:4px 0 18px;padding:16px 18px;border-radius:18px;background:#fff5f6;border:1px solid #ffd5dc;color:#3a3a3c}
.cg-note svg{flex:none;margin-top:3px;color:#e11d48}.cg-note p{margin:0;font-size:16px;line-height:1.65}
.cg-fig{margin:6px 0 22px;padding:20px 18px 16px;border-radius:24px;border:1px solid #ececf0;background:linear-gradient(180deg,#fbfbfd,#fff)}
.cg-fig figcaption{margin-top:8px;text-align:center;font-size:14px;color:#6e6e73}
.cg-tw{margin:4px 0 18px;border:1px solid #ececf0;border-radius:20px;overflow:hidden}
.cg-t{width:100%;border-collapse:collapse;text-align:left;font-size:15.5px;line-height:1.55}
.cg-t th{background:#f5f5f7;padding:12px 16px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6e6e73}
.cg-t td{padding:14px 16px;vertical-align:top;color:#3a3a3c;border-top:1px solid #f0f0f3}
.cg-t td:first-child{font-weight:680;color:#1d1d1f;white-space:nowrap}
@media(max-width:640px){
  .cg-t,.cg-t tbody,.cg-t tr,.cg-t td{display:block;width:100%}
  .cg-t thead{display:none}
  .cg-t tr{padding:14px 16px;border-top:1px solid #f0f0f3}.cg-t tr:first-child{border-top:0}
  .cg-t td{padding:0;border:0;white-space:normal}.cg-t td+td{margin-top:8px}
  .cg-t td[data-label]::before{content:attr(data-label);display:block;margin-bottom:2px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
}

.cg-event{scroll-margin-top:100px;margin:4px 0 56px;overflow:hidden;border-radius:28px;border:1px solid #ececf0;background:#fff;
  box-shadow:0 1px 2px rgba(0,0,0,.04),0 30px 60px -36px rgba(0,0,0,.3)}
.cg-event-media{position:relative;aspect-ratio:16/7;background:#000;overflow:hidden}
.cg-event-media img{display:block;width:100%;height:100%;object-fit:cover;object-position:28% 40%}
.cg-event-media p{position:absolute;right:26px;bottom:22px;margin:0;text-align:right;color:#fff;font-size:clamp(17px,2.4vw,26px);line-height:1.1;font-weight:800;letter-spacing:-.02em}
.cg-event-media p span{display:block;margin-bottom:6px;font-size:clamp(9.5px,1vw,11.5px);font-weight:700;letter-spacing:.42em;text-transform:uppercase;color:rgba(255,255,255,.6)}
@media(max-width:520px){.cg-event-media{aspect-ratio:16/9}.cg-event-media p{right:16px;bottom:14px;max-width:46%}}
.cg-event-body{padding:26px 22px 28px}@media(min-width:640px){.cg-event-body{padding:30px 32px 32px}}
.cg-event-eyebrow{margin:0;font-size:12.5px;font-weight:750;letter-spacing:.1em;text-transform:uppercase;color:#e11d48}
.cg-event-h{margin:8px 0 12px;font-size:clamp(24px,2.8vw,30px);line-height:1.12;letter-spacing:-.03em;font-weight:790}
.cg-event-facts{list-style:none;margin:4px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.cg-event-facts li{display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:999px;background:#f5f5f7;font-size:13.5px;font-weight:620;color:#1d1d1f}
.cg-event-facts svg{color:#e11d48}
.cg-textlink{display:inline-flex;align-items:center;gap:6px;margin-top:18px;font-size:15px;font-weight:650;color:#1d1d1f;text-decoration:none}
.cg-textlink:hover{text-decoration:underline;text-underline-offset:4px}

.cg-faq{display:grid;gap:10px}
.cg-faq details{border:1px solid #ececf0;border-radius:18px;background:#fff;padding:0 20px}
.cg-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:14px;padding:18px 0}
.cg-faq summary::-webkit-details-marker{display:none}
.cg-faq h3{margin:0;font-size:16.5px;line-height:1.4;font-weight:680}
.cg-faq summary span{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#f5f5f7;font-size:18px;transition:transform .2s}
.cg-faq details[open] summary span{transform:rotate(45deg)}
.cg-faq details p{margin:0 0 18px;font-size:15.5px;line-height:1.7;color:#3a3a3c}

.cg-more{margin-top:24px;padding-top:44px;border-top:1px solid #ececf0}
.cg-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px 20px}.cg-row .cg-h2{margin:0}.cg-row .cg-textlink{margin:0}
.cg-cats{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:12px}
@media(min-width:640px){.cg-cats{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1024px){.cg-cats{grid-template-columns:repeat(4,minmax(0,1fr))}}
.cg-cat{position:relative;height:100%;display:flex;flex-direction:column;gap:4px;padding:18px 18px 20px;border-radius:20px;border:1px solid #ececf0;background:#fff;color:#1d1d1f;text-decoration:none;transition:transform .15s,box-shadow .2s}
a.cg-cat:hover{transform:translateY(-2px);box-shadow:0 20px 40px -26px rgba(0,0,0,.3)}
.cg-cat-ic{width:40px;height:40px;margin-bottom:8px;border-radius:13px;display:grid;place-items:center;background:#fff1f3;color:#e11d48}
.cg-cat-t{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:720}
.cg-cat-t small{position:absolute;top:18px;right:16px;padding:3px 9px;border-radius:999px;background:#f5f5f7;font-size:11px;font-weight:650;color:#86868b;white-space:nowrap}
.cg-cat-d{font-size:14px;line-height:1.5;color:#6e6e73}
.cg-cat-go{position:absolute;top:18px;right:16px;color:#86868b}

.cg-src{margin-top:48px}
.cg-src h2{margin:0 0 10px;font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
.cg-src ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.cg-src a{font-size:14px;line-height:1.5;color:#6e6e73;text-decoration:underline;text-decoration-color:#d2d2d7;text-underline-offset:3px}.cg-src a:hover{color:#1d1d1f}
`;
