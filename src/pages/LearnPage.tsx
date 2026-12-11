import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../features/seo/Seo';
import { LEARN_PAGES } from '../content/learn';
import type { LearnBlock, LearnGuide } from '../content/learn/types';
import { LEARN_GUIDES } from '../data/learnList';
import NotFoundPage from './NotFoundPage';

/* The "Learn" pages for players and learners (/how-to-start-ctf, /pentest-tools, …) and their hub (/learn).
   The text lives in src/content/learn/<slug>.ts; this file only lays it out.
   Plain text, no interactivity, so the prerendered HTML carries everything. */

const SITE = 'https://cyberhx.com';
const ORG = { '@type': 'Organization', name: 'CyberHx', url: SITE, logo: `${SITE}/cyberhx-logo.png` };

/** [label](href) and **bold**, nothing else. */
function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) out.push(<strong key={m.index} className="font-semibold text-white">{m[3]}</strong>);
    else {
      const [label, href] = [m[1], m[2]];
      const cls = 'text-lime underline underline-offset-4';
      out.push(href.startsWith('/')
        ? <Link key={m.index} to={href} className={cls}>{label}</Link>
        : <a key={m.index} href={href} className={cls} target="_blank" rel="noopener noreferrer">{label}</a>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out.map((x, i) => <Fragment key={i}>{x}</Fragment>)}</>;
}

/** The text without markup, for structured data. */
const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');

function Block({ b }: { b: LearnBlock }) {
  if (b.type === 'p') return <p><Inline text={b.text} /></p>;
  if (b.type === 'note') {
    return <p className="rounded-2xl border border-lime/30 bg-lime/[0.06] px-5 py-4 text-[16px] leading-7 text-white/80"><Inline text={b.text} /></p>;
  }
  if (b.type === 'list') {
    const items = b.items.map((x, i) => (
      <li key={i} className="flex gap-3">
        {b.ordered
          ? <span className="mt-[3px] grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/[0.08] text-[13px] font-semibold text-white">{i + 1}</span>
          : <span className="mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />}
        <span><Inline text={x} /></span>
      </li>
    ));
    return b.ordered ? <ol className="space-y-3">{items}</ol> : <ul className="space-y-2.5">{items}</ul>;
  }
  return (
    // Phones: each row becomes a small card (first cell = title, the rest labelled with their column name), so nothing is cut off.
    <div className="rounded-2xl border border-white/[0.08] sm:overflow-x-auto">
      <table className="w-full text-left text-[15.5px] leading-7 max-sm:block sm:min-w-[560px]">
        <thead className="bg-white/[0.04] text-[13px] uppercase tracking-[0.08em] text-white/50 max-sm:hidden">
          <tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06] max-sm:block">
          {b.rows.map((r, i) => (
            <tr key={i} className="max-sm:block max-sm:px-4 max-sm:py-3.5">
              {r.map((c, j) => (
                <td
                  key={j}
                  data-label={j ? b.head[j] : undefined}
                  className={`px-4 py-3 align-top max-sm:block max-sm:p-0 ${j === 0
                    ? 'font-semibold text-white'
                    : 'text-white/65 max-sm:mt-2 max-sm:leading-6 max-sm:before:block max-sm:before:text-[11.5px] max-sm:before:font-semibold max-sm:before:uppercase max-sm:before:tracking-[0.08em] max-sm:before:text-white/40 max-sm:before:content-[attr(data-label)]'}`}
                >
                  <Inline text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Crumbs = ({ here }: { here?: string }) => (
  <nav aria-label="Breadcrumb" className="text-[14px] text-white/45">
    <Link to="/" className="hover:text-white">CyberHx</Link> <span aria-hidden="true">/</span>{' '}
    {here ? <><Link to="/learn" className="hover:text-white">Learn</Link> <span aria-hidden="true">/</span> <span className="text-white/70">{here}</span></> : <span className="text-white/70">Learn</span>}
  </nav>
);

const MoreLearn = ({ current }: { current?: string }) => (
  <section className="mx-auto max-w-4xl px-5 pb-12 sm:px-6 lg:px-8">
    <h2 className="font-display text-2xl sm:text-3xl">Keep learning</h2>
    <ul className="mt-6 grid gap-x-8 gap-y-4 text-[16px] sm:grid-cols-2">
      {LEARN_GUIDES.filter((g) => g.path !== current).map((g) => (
        <li key={g.path}><Link to={g.path} className="text-lime underline underline-offset-4">{g.label}</Link><span className="block text-[14px] leading-6 text-white/50">{g.blurb}</span></li>
      ))}
      {[{ path: '/capt', label: 'CAPT certification', blurb: 'Beginner pentest certification: 14 daily labs and a 6-hour exam.' },
        { path: '/cppt', label: 'CPPT certification', blurb: 'Advanced pentest certification, with Active Directory and reporting.' }]
        .filter((g) => g.path !== current)
        .map((g) => <li key={g.path}><Link to={g.path} className="text-lime underline underline-offset-4">{g.label}</Link><span className="block text-[14px] leading-6 text-white/50">{g.blurb}</span></li>)}
    </ul>
  </section>
);

const CtaLink = ({ href, className, children }: { href: string; className: string; children: ReactNode }) =>
  href.startsWith('/') ? <Link to={href} className={className}>{children}</Link> : <a href={href} className={className}>{children}</a>;

function jsonLd(g: LearnGuide) {
  const url = SITE + g.path;
  const label = LEARN_GUIDES.find((x) => x.path === g.path)?.label ?? g.h1;
  const ld: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.description,
      inLanguage: 'en',
      datePublished: g.updated,
      dateModified: g.updated,
      author: ORG,
      publisher: ORG,
      mainEntityOfPage: url,
      url,
      keywords: g.keywords.join(', '),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'CyberHx', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Learn', item: `${SITE}/learn` },
        { '@type': 'ListItem', position: 3, name: label, item: url },
      ],
    },
  ];
  if (g.faq.length) {
    ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map((x) => ({ '@type': 'Question', name: plain(x.q), acceptedAnswer: { '@type': 'Answer', text: plain(x.a) } })) });
  }
  if (g.howToSteps?.length) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: g.h1,
      description: plain(g.lead),
      step: g.howToSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: plain(s.name), text: plain(s.text) })),
    });
  }
  return ld;
}

export function LearnGuidePage({ g }: { g: LearnGuide }) {
  const label = LEARN_GUIDES.find((x) => x.path === g.path)?.label ?? g.h1;
  return (
    <>
      <Seo title={g.metaTitle} description={g.description} path={g.path} type="article" keywords={g.keywords.join(', ')} jsonLd={jsonLd(g)} />
      <section className="border-b border-white/[0.06] pb-14 pt-28 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Crumbs here={label} />
          <h1 className="font-display mt-6 text-4xl leading-[1.05] sm:text-6xl">{g.h1}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/65 sm:text-xl sm:leading-9"><Inline text={g.lead} /></p>
          {!!g.facts?.length && (
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
              {g.facts.slice(0, 4).map(([k, v]) => (
                <div key={k} className="bg-ink p-4">
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">{k}</dt>
                  <dd className="mt-1 text-[16px] font-semibold leading-6 text-white">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-6 text-[14px] text-white/45">Updated {new Date(`${g.updated}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · By CyberHx</p>
        </div>
      </section>

      <nav aria-label="On this page" className="mx-auto max-w-4xl px-5 pt-10 sm:px-6 lg:px-8">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/45">On this page</p>
        <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-[15.5px] sm:grid-cols-2">
          {g.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-white/70 underline-offset-4 hover:text-white hover:underline">{s.title}</a></li>)}
          {!!g.faq.length && <li><a href="#faq" className="text-white/70 underline-offset-4 hover:text-white hover:underline">Questions people ask</a></li>}
        </ol>
      </nav>

      {g.sections.map((s) => (
        <section key={s.id} id={s.id} className="mx-auto max-w-4xl scroll-mt-24 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">{s.title}</h2>
          <div className="mt-6 space-y-5 text-[17px] leading-8 text-white/65">
            {s.blocks.map((b, i) => <Block key={i} b={b} />)}
          </div>
        </section>
      ))}

      {!!g.faq.length && (
        <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl">Questions people ask</h2>
          <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {g.faq.map((x) => (
              <details key={x.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-white [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[17px] font-semibold">{x.q}</h3>
                  <span className="text-xl text-lime transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 leading-8 text-white/60"><Inline text={x.a} /></p>
              </details>
            ))}
          </div>
        </section>
      )}

      {!!g.sources?.length && (
        <section className="mx-auto max-w-4xl px-5 pb-6 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl">Sources</h2>
          <ul className="mt-4 space-y-2 text-[15px] leading-7">
            {g.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-white/70 underline underline-offset-4 hover:text-white">{s.title}</a></li>)}
          </ul>
        </section>
      )}

      <MoreLearn current={g.path} />

      <section className="mx-auto max-w-4xl px-5 pb-28 pt-6 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#0c1324] to-[#080d1a] p-7 sm:p-10">
          <h2 className="font-display text-3xl sm:text-4xl">{g.cta.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/60"><Inline text={g.cta.text} /></p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CtaLink href={g.cta.primary.href} className="btn btn-lime">{g.cta.primary.label} <ArrowRight size={17} /></CtaLink>
            {g.cta.secondary && <CtaLink href={g.cta.secondary.href} className="text-[15px] font-semibold text-white/75 underline underline-offset-4 hover:text-white">{g.cta.secondary.label}</CtaLink>}
          </div>
        </div>
      </section>
    </>
  );
}

/** One Learn page by its path (each route passes its own path). */
export function LearnByPath({ path }: { path: string }) {
  const g = LEARN_PAGES[path];
  return g ? <LearnGuidePage g={g} /> : <NotFoundPage />;
}

/** /learn: the list of Learn pages. */
export function LearnHubPage() {
  const extra = [
    { path: '/capt', label: 'CAPT certification', blurb: 'Beginner penetration testing certification: 14 daily labs, then a 6-hour final exam.' },
    { path: '/cppt', label: 'CPPT certification', blurb: 'Advanced penetration testing: web exploitation, privilege escalation, Active Directory and reporting.' },
    { path: '/guides', label: 'Guides for CTF organisers', blurb: 'How to organise, budget and run your own CTF.' },
  ];
  const all = [...LEARN_GUIDES, ...extra];
  return (
    <>
      <Seo
        title="Learn Cybersecurity: Free Guides on CTF and Pentesting | CyberHx"
        description="Free, simple guides from CyberHx: how to start CTF, pentest tools, MITRE ATT&CK, the CAPT exam, space security CTFs and what penetration testing costs."
        path="/learn"
        keywords="learn cybersecurity, CTF for beginners, pentest tools, MITRE ATT&CK, CAPT exam, space security CTF, penetration testing cost"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Learn cybersecurity with CyberHx',
            url: `${SITE}/learn`,
            publisher: ORG,
            hasPart: all.map((g) => ({ '@type': 'WebPage', name: g.label, url: SITE + g.path })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'CyberHx', item: SITE },
              { '@type': 'ListItem', position: 2, name: 'Learn', item: `${SITE}/learn` },
            ],
          },
        ]}
      />
      <section className="border-b border-white/[0.06] pb-14 pt-28 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Crumbs />
          <h1 className="font-display mt-6 text-4xl leading-[1.05] sm:text-6xl">Learn cybersecurity</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/65 sm:text-xl sm:leading-9">Free guides in simple English: how to start CTF, the main pentest tools, MITRE ATT&amp;CK, the CAPT exam and more. Read one, then practise on the CyberHx Pentest Lab or in a free CTF.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 pb-28 pt-12 sm:px-6 lg:px-8">
        <ul className="grid gap-4 sm:grid-cols-2">
          {all.map((g) => (
            <li key={g.path}>
              <Link to={g.path} className="group block h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition hover:border-white/20 hover:bg-white/[0.04]">
                <h2 className="font-display text-xl text-white">{g.label}</h2>
                <p className="mt-2 text-[15.5px] leading-7 text-white/60">{g.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-lime">Read <ArrowRight size={15} className="transition group-hover:translate-x-0.5" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
