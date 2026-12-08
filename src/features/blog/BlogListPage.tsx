import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  categoryCounts, explain, coverOf, groupCards, isConfigured, listAuthors, listPosts, listWriteups, PAGE_SIZE, viewsOf,
  type Author, type PostCard as Card,
} from './api';
import { Cover, WriterCard } from './PostCard';
import { authorLabel, compactNumber, DIFFICULTY, isAnonymous, sameText } from './utils';
import { Seo, breadcrumbLd, SITE } from '../seo/Seo';
import { BlogCompanion } from './BlogCompanion';
import { BookBanner } from './BookBanner';
import { BLOG_SECTIONS, blogSection, sectionForCategory } from '../../../shared/blogSections';
import { eventBySlug } from '../../data/events';

/* /blog and /blog/<section>.
   The hub shows everything, newest first. Each section (News, Write-ups, Tutorials, Scam alerts, Research) is a
   page of its own with a stable URL, so search engines can rank it. Write-ups can also be read by event or by
   writer, because many players write about the same CTF. */

type View = 'popular' | 'latest' | 'event' | 'writer';
const VIEWS: { id: View; label: string }[] = [
  { id: 'popular', label: 'Most read' },
  { id: 'latest', label: 'Latest' },
  { id: 'event', label: 'By event' },
  { id: 'writer', label: 'By writer' },
];
const DIFFICULTIES = ['easy', 'medium', 'hard', 'insane'] as const;

const tabClass = (on: boolean) =>
  `block whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${
    on ? 'border-white bg-white text-ink' : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:text-white'
  }`;
const textFilterClass = (on: boolean) =>
  `whitespace-nowrap text-[15px] transition ${on ? 'font-semibold text-white' : 'text-white/50 hover:text-white'}`;

export default function BlogListPage({ section: sectionSlug }: { section?: string }) {
  const section = sectionSlug ? blogSection(sectionSlug) : null;
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const rawCategory = params.get('category') ?? '';
  const tag = params.get('tag') ?? '';
  const viewParam = params.get('view') as View | null;
  const isWriteups = section?.slug === 'writeups';
  // Every list opens on the most read (then most liked). Write-ups can also be grouped or shown newest first.
  const view: View = isWriteups ? (viewParam && VIEWS.some((v) => v.id === viewParam) ? viewParam : 'popular') : 'popular';
  const flat = view === 'popular' || view === 'latest';
  const difficulty = params.get('difficulty') ?? '';
  // Inside a section only its own categories can narrow the list.
  const category = section ? (section.categories.includes(rawCategory) ? rawCategory : '') : rawCategory;

  const [search, setSearch] = useState(q);
  const [counts, setCounts] = useState<Map<string, number> | null>(null);
  const [writers, setWriters] = useState<Author[]>([]);
  const [posts, setPosts] = useState<Card[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [state, setState] = useState<'loading' | 'ready' | 'more' | 'error'>('loading');
  const [error, setError] = useState('');
  const [writeups, setWriteups] = useState<Card[] | null>(null);
  const [writeupsError, setWriteupsError] = useState('');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const reqId = useRef(0);

  // Old links (/blog?category=CTF%20Writeups) land on the section page that now owns that category.
  useEffect(() => {
    if (section || !rawCategory) return;
    const home = sectionForCategory(rawCategory);
    if (!home) return;
    const next = new URLSearchParams(params);
    if (home.categories.length === 1) next.delete('category');
    navigate({ pathname: `/blog/${home.slug}`, search: next.toString() ? `?${next}` : '' }, { replace: true });
  }, [section, rawCategory, params, navigate]);

  useEffect(() => {
    categoryCounts().then(setCounts).catch(() => undefined);
    if (!section) listAuthors(6).then(setWriters).catch(() => undefined);
  }, [section]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setExpanded(new Set());
  }, [sectionSlug]);

  const sectionCount = (slugs: string[]) => (counts ? slugs.reduce((n, c) => n + (counts.get(c) ?? 0), 0) : null);
  const totalPosts = counts ? [...counts.values()].reduce((a, b) => a + b, 0) : null;

  // Keep the box in sync when the URL changes (back button, tag links).
  useEffect(() => setSearch(q), [q]);

  // Debounce typing into the URL.
  useEffect(() => {
    if (search === q) return;
    const t = setTimeout(() => {
      const next = new URLSearchParams(params);
      if (search.trim()) next.set('q', search.trim());
      else next.delete('q');
      setParams(next, { replace: true });
    }, 300);
    return () => clearTimeout(t);
  }, [search, q, params, setParams]);

  const load = (p: number) => {
    const id = ++reqId.current;
    setState(p === 1 ? 'loading' : 'more');
    listPosts({ page: p, category: category || section?.categories || undefined, search: q, tag, sort: view === 'popular' ? 'views' : 'latest' })
      .then(({ posts: rows, total: n }) => {
        if (id !== reqId.current) return;
        setPosts((prev) => (p === 1 ? rows : [...prev, ...rows]));
        setTotal(n);
        setPage(p);
        setState('ready');
      })
      .catch((e) => {
        if (id !== reqId.current) return;
        setError(explain(e));
        setState('error');
      });
  };

  useEffect(() => {
    if (!isConfigured()) {
      setError(explain(null));
      setState('error');
      return;
    }
    load(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, category, tag, sectionSlug, view === 'popular']);

  // Every write-up at once, for the by-event and by-writer views and the difficulty filter.
  useEffect(() => {
    if (section?.slug !== 'writeups' || writeups || !isConfigured()) return;
    if (flat && !difficulty) return;
    listWriteups().then(setWriteups).catch((e) => setWriteupsError(explain(e)));
  }, [section, flat, difficulty, writeups]);

  const setParam = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next);
  };
  const clearAll = () => setParams(new URLSearchParams());

  const filtering = !!(q || category || tag || difficulty);

  const toggle = (key: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  /* ── Copy and SEO ── */
  const title = section
    ? category && section.categories.length > 1
      ? `${category} — ${section.name} · CyberHx Blog`
      : section.title
    : tag
      ? `#${tag} — CyberHx Blog`
      : 'CyberHx Blog — CTF Write-ups, News, Tutorials and Security Research';
  const description = section
    ? section.description
    : 'Write-ups, news, tutorials, scam alerts and research from the CyberHx community in 90+ countries. Learn, practice and stay ahead.';
  const path = section ? `/blog/${section.slug}` : '/blog';
  const heading = section ? section.name : 'CyberHx Blog';
  const lead = section
    ? section.lead
    : 'Write-ups, tutorials and news from the community.';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': section ? 'CollectionPage' : 'Blog',
      name: section ? `${section.name} · CyberHx Blog` : 'CyberHx Blog',
      url: SITE + path,
      description,
      ...(posts.length
        ? {
            [section ? 'hasPart' : 'blogPost']: posts.slice(0, 12).map((p) => ({
              '@type': 'BlogPosting',
              headline: p.title,
              url: `${SITE}/blog/${p.slug}`,
              datePublished: p.published_at || undefined,
              author: { '@type': 'Person', name: authorLabel(p.author_name) },
              image: /^https?:\/\//.test(coverOf(p)) ? coverOf(p) : undefined,
            })),
          }
        : {}),
    },
    breadcrumbLd(section ? [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: section.name, path }] : [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]),
  ];

  const showWriteupViews = section?.slug === 'writeups';
  const grouped = !flat;

  return (
    <div className="min-h-screen bg-ink pb-24 pt-28 text-white">
      <Seo title={title} description={description} path={path} noindex={!!(q || tag || difficulty || (section && category))} jsonLd={jsonLd}
        keywords={section ? `${section.categories.join(', ').toLowerCase()}, cyberhx` : 'cybersecurity blog, ctf writeups, scam alert, ethical hacking tutorials, malware analysis, bug bounty'} />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {!section && <BookBanner />}
        {/* Header */}
        <header>
          {section && <p className="text-[15px] text-white/55"><Link to="/blog" className="transition hover:text-white">CyberHx Blog</Link></p>}
          <h1 className={`font-display text-4xl text-white sm:text-5xl ${section ? 'mt-2' : ''}`}>{heading}</h1>
          <p className="mt-3 max-w-xl text-lg leading-7 text-white/55">{lead}</p>
        </header>

        {/* Write a post: the one thing we want readers to do */}
        <section aria-label="Write a post" className="mt-7 flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-white">Share what you learned</h2>
            <p className="mt-0.5 text-[15px] text-white/55">No account needed. It takes three steps.</p>
            <ol className="mt-3 flex flex-wrap gap-2 text-[13px] font-semibold text-white/75">
              {['1 · Write', '2 · Add photos', '3 · Send'].map((t) => (
                <li key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5">{t}</li>
              ))}
            </ol>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <Link to="/blog/write" className="btn btn-lime w-full justify-center sm:w-auto">Write a post</Link>
            <Link to="/blog/feedback" className="hidden whitespace-nowrap text-sm font-semibold text-white/60 transition hover:text-white sm:order-first sm:block">Share feedback</Link>
          </div>
        </section>

        {/* Sections */}
        <nav aria-label="Blog sections" className="mt-7">
          <ul className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            <li><NavLink to="/blog" end className={({ isActive }) => tabClass(isActive)}>All{typeof totalPosts === 'number' && <Count n={totalPosts} />}</NavLink></li>
            {BLOG_SECTIONS.map((s) => {
              const n = sectionCount(s.categories);
              return (
                <li key={s.slug}>
                  <NavLink to={`/blog/${s.slug}`} className={({ isActive }) => tabClass(isActive)}>{s.name}{typeof n === 'number' && <Count n={n} />}</NavLink>
                </li>
              );
            })}
            <li><NavLink to="/blog/writers" className={({ isActive }) => tabClass(isActive)}>Writers</NavLink></li>
          </ul>
        </nav>

        {/* Search + refinements */}
        <div className="mt-5 flex flex-col gap-4">
          <label className="relative block sm:w-80">
            <span className="sr-only">Search {section ? section.name.toLowerCase() : 'posts'}</span>
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={search}
              data-companion="search"
              onChange={(e) => setSearch(e.target.value)}
              placeholder={section ? `Search ${section.name.toLowerCase()}` : 'Search the blog'}
              className="w-full rounded-full border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-9 text-sm text-white shadow-sm outline-none transition placeholder:text-white/35 focus:border-lime focus:ring-2 focus:ring-lime/30"
            />
            {search && (
              <button type="button" aria-label="Clear search" onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                <X size={16} />
              </button>
            )}
          </label>

          {showWriteupViews && (
            <div className="hide-scrollbar -mx-5 flex items-center gap-6 overflow-x-auto px-5 lg:mx-0 lg:px-0">
              <div role="tablist" aria-label="Arrange write-ups" className="flex items-center gap-5">
                {VIEWS.map((v) => (
                  <button key={v.id} type="button" role="tab" aria-selected={view === v.id} onClick={() => setParam('view', v.id === 'popular' ? '' : v.id)} className={textFilterClass(view === v.id)}>
                    {v.label}
                  </button>
                ))}
              </div>
              <span aria-hidden="true" className="h-4 w-px shrink-0 bg-white/15" />
              <div className="flex items-center gap-5" aria-label="Difficulty">
                <button type="button" onClick={() => setParam('difficulty', '')} className={textFilterClass(!difficulty)}>Any level</button>
                {DIFFICULTIES.map((d) => (
                  <button key={d} type="button" onClick={() => setParam('difficulty', d === difficulty ? '' : d)} aria-pressed={difficulty === d} className={textFilterClass(difficulty === d)}>
                    {DIFFICULTY[d].label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {section && !showWriteupViews && section.categories.length > 1 && (
            <div className="hide-scrollbar -mx-5 flex items-center gap-5 overflow-x-auto px-5 lg:mx-0 lg:px-0" aria-label="Topics">
              <button type="button" onClick={() => setParam('category', '')} className={textFilterClass(!category)}>All topics</button>
              {section.categories
                .filter((c) => !counts || (counts.get(c) ?? 0) > 0 || c === category)
                .map((c) => (
                  <button key={c} type="button" onClick={() => setParam('category', c === category ? '' : c)} aria-pressed={category === c} className={textFilterClass(category === c)}>
                    {c}{counts && <Count n={counts.get(c) ?? 0} />}
                  </button>
                ))}
            </div>
          )}
        </div>

        {tag && (
          <p className="mt-5 flex items-center gap-2 text-sm text-white/55">
            Tagged
            <span className="flex items-center gap-1 rounded-md bg-lime/20 px-2 py-0.5 font-semibold text-lime">
              {tag}
              <button type="button" aria-label="Remove tag filter" onClick={() => setParam('tag', '')}><X size={13} /></button>
            </span>
          </p>
        )}

        {/* Content */}
        <div className="mt-6">
          {grouped || difficulty ? (
            <WriteupViews
              view={view}
              difficulty={difficulty}
              search={q}
              cards={writeups}
              error={writeupsError}
              expanded={expanded}
              onToggle={toggle}
              onClear={clearAll}
            />
          ) : (
            <>
              {state === 'loading' && (
                <RowSkeletons />
              )}

              {state === 'error' && (
                <div className="rounded-3xl border border-white/[0.07] bg-[#0b1020] p-10 text-center">
                  <h2 className="font-display text-2xl text-white">The blog couldn't load</h2>
                  <p className="mx-auto mt-2 max-w-md text-white/55">{error}</p>
                  {isConfigured() && <button type="button" onClick={() => load(1)} className="btn btn-ghost mt-6">Try again</button>}
                </div>
              )}

              {(state === 'ready' || state === 'more') && posts.length === 0 && (
                <div className="rounded-3xl border border-dashed border-white/15 p-12 text-center">
                  {filtering ? (
                    <>
                      <h2 className="font-display text-2xl text-white">Nothing matches that</h2>
                      <p className="mt-2 text-white/55">Try another word or topic.</p>
                      <button type="button" onClick={clearAll} className="btn btn-ghost mt-6">Clear filters</button>
                    </>
                  ) : (
                    <>
                      <h2 className="font-display text-2xl text-white">{section ? `No ${section.name.toLowerCase()} yet` : 'No posts yet'}</h2>
                      <p className="mt-2 text-white/55">{section?.slug === 'writeups' ? 'Solved a CyberHx challenge? Write it up and it goes here.' : 'Be the first to write for the CyberHx blog.'}</p>
                      <Link to="/blog/write" className="btn btn-lime mt-6">Write the first post</Link>
                    </>
                  )}
                </div>
              )}

              {posts.length > 0 && <PostRows posts={posts} />}

              {posts.length > 0 && posts.length < total && (
                <div className="mt-12 text-center">
                  <button type="button" onClick={() => load(page + 1)} disabled={state === 'more'} className="btn btn-ghost disabled:opacity-60">
                    {state === 'more' ? 'Loading…' : `Show more (${total - posts.length} left)`}
                  </button>
                </div>
              )}
              {posts.length > PAGE_SIZE && posts.length >= total && (
                <p className="mt-12 text-center text-sm text-white/45">That is everything, for now.</p>
              )}
            </>
          )}
        </div>

        {/* Hub only: the sections, then the writers */}
        {!section && !filtering && (
          <section aria-labelledby="sections-h" className="mt-20 border-t border-white/10 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="sections-h" className="font-display text-3xl text-white">Read by section</h2>
              <p className="max-w-md text-[15px] leading-7 text-white/50">Five sections, each with its own page. Follow the one that fits what you are working on.</p>
            </div>
            <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {BLOG_SECTIONS.map((s) => {
                const n = sectionCount(s.categories);
                return (
                  <li key={s.slug}>
                    <Link to={`/blog/${s.slug}`} className="group grid gap-2 py-6 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-8">
                      <span className="font-display text-2xl text-white">{s.name}</span>
                      <span className="text-[15px] leading-7 text-white/55">{s.lead}</span>
                      <span className="flex items-center gap-2 text-[15px] font-semibold text-white/70 transition group-hover:text-white">
                        {typeof n === 'number' ? `${n} ${n === 1 ? 'post' : 'posts'}` : 'Open'}
                        <ArrowRight size={16} className="text-lime transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {!section && !filtering && writers.length > 0 && (
          <section aria-labelledby="writers-h" className="mt-20">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="writers-h" className="font-display text-3xl text-white">Top writers</h2>
                <p className="mt-1 text-white/50">The people behind the posts. Publish one and you are on this list.</p>
              </div>
              <Link to="/blog/writers" className="text-sm font-semibold text-lime hover:underline">All writers →</Link>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {writers.map((w) => <WriterCard key={w.slug} w={w} />)}
            </ul>
          </section>
        )}
      </div>
      <BlogCompanion signals={{ mode: 'list', state, total: Math.max(total, posts.length), filtering, q, category: category || section?.name || '', tag }} />
    </div>
  );
}

const Count = ({ n }: { n: number }) => (n > 0 ? <span className="ml-1.5 text-[13px] font-medium tabular-nums opacity-50">{n}</span> : null);

/* One post per row: what it is, the title, one line about it, and its picture on the right. */
function PostRows({ posts }: { posts: Card[] }) {
  return (
    <ul className="divide-y divide-white/10 border-b border-white/10">
      {posts.map((p) => (
        <li key={p.id}>
          <Link to={`/blog/${p.slug}`} className="group flex items-center gap-4 py-5 sm:gap-6">
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-white/55">
                <span>{p.category}</span>
                {p.read_time ? <><span aria-hidden="true">·</span><span>{p.read_time} min read</span></> : null}
                {p.views > 0 && <><span aria-hidden="true">·</span><span>{compactNumber(p.views)} views</span></>}
                {p.likes > 0 && <><span aria-hidden="true">·</span><span>{compactNumber(p.likes)} likes</span></>}
              </p>
              <h3 className="mt-1 text-lg font-bold leading-snug text-white transition group-hover:underline sm:text-xl">{p.title}</h3>
              {!sameText(p.excerpt, p.title) && <p className="mt-1 line-clamp-2 text-[15px] leading-6 text-white/55">{p.excerpt}</p>}
              <p className="mt-1.5 text-[13px] text-white/45">{authorLabel(p.author_name)}</p>
            </div>
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24">
              <Cover src={coverOf(p)} alt="" seed={p.slug} label={p.category} />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const RowSkeletons = () => (
  <ul className="divide-y divide-white/10" aria-hidden="true">
    {Array.from({ length: 5 }, (_, i) => (
      <li key={i} className="flex items-center gap-4 py-5">
        <div className="flex-1 space-y-2.5">
          <div className="h-3 w-32 animate-pulse rounded bg-white/10" />
          <div className="h-5 w-3/4 animate-pulse rounded bg-white/10" />
          <div className="h-3.5 w-full animate-pulse rounded bg-white/10" />
        </div>
        <div className="h-20 w-20 shrink-0 animate-pulse rounded-2xl bg-white/10 sm:h-24 sm:w-24" />
      </li>
    ))}
  </ul>
);

/* Write-ups arranged by event or by writer, or the latest ones at one difficulty. All client-side from one load. */
function WriteupViews({ view, difficulty, search, cards, error, expanded, onToggle, onClear }: {
  view: View;
  difficulty: string;
  search: string;
  cards: Card[] | null;
  error: string;
  expanded: Set<string>;
  onToggle: (key: string) => void;
  onClear: () => void;
}) {
  const term = search.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      (cards ?? []).filter(
        (c) =>
          (!difficulty || c.difficulty === difficulty) &&
          (!term || `${c.title} ${c.excerpt} ${c.author_name}`.toLowerCase().includes(term)),
      ),
    [cards, difficulty, term],
  );

  if (error) {
    return (
      <div className="rounded-3xl border border-white/[0.07] bg-[#0b1020] p-10 text-center">
        <h2 className="font-display text-2xl text-white">The write-ups couldn't load</h2>
        <p className="mx-auto mt-2 max-w-md text-white/55">{error}</p>
      </div>
    );
  }
  if (!cards) {
    return (
      <RowSkeletons />
    );
  }
  if (!filtered.length) {
    return (
      <div className="rounded-3xl border border-dashed border-white/15 p-12 text-center">
        <h2 className="font-display text-2xl text-white">No write-ups match that</h2>
        <p className="mt-2 text-white/55">Try another level or clear the search.</p>
        <button type="button" onClick={onClear} className="btn btn-ghost mt-6">Clear filters</button>
      </div>
    );
  }

  if (view === 'popular' || view === 'latest') {
    // Cards arrive most read first; "Latest" re-sorts them by date.
    const list = view === 'latest' ? [...filtered].sort((a, b) => (b.published_at || '').localeCompare(a.published_at || '')) : filtered;
    return (
      <PostRows posts={list} />
    );
  }

  const groups =
    view === 'event'
      ? groupCards(filtered, (c) => c.event_slug || '_other')
      : groupCards(filtered, (c) => (c.author_slug && !isAnonymous(c.author_name) ? c.author_slug : '_anon'));
  // Named groups first, the most read leading; the catch-all last.
  groups.sort((a, b) => Number(a[0].startsWith('_')) - Number(b[0].startsWith('_')) || viewsOf(b[1]) - viewsOf(a[1]) || b[1].length - a[1].length);
  const LIMIT = 6;

  return (
    <div className="space-y-14">
      {groups.map(([key, list]) => {
        const open = expanded.has(key);
        const shown = open ? list : list.slice(0, LIMIT);
        const first = list[0];
        const head =
          view === 'event'
            ? key === '_other'
              ? { name: 'Other challenges', to: '' }
              : { name: eventBySlug(key)?.title || key.replace(/-/g, ' '), to: `/events/${key}` }
            : key === '_anon'
              ? { name: 'Anonymous contributors', to: '' }
              : { name: authorLabel(first.author_name), to: `/blog/author/${key}` };
        return (
          <section key={key} aria-labelledby={`g-${key}`}>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-4">
                {view === 'writer' && key !== '_anon' && (
                  first.author_avatar
                    ? <img src={first.author_avatar} alt="" className="h-12 w-12 rounded-full object-cover ring-1 ring-white/10" />
                    : <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime/20 text-base font-bold text-lime">{first.author_name[0]?.toUpperCase()}</span>
                )}
                <div>
                  <h2 id={`g-${key}`} className="font-display text-2xl text-white sm:text-3xl">
                    {head.to ? <Link to={head.to} className="transition hover:text-lime">{head.name}</Link> : head.name}
                  </h2>
                  <p className="mt-1 text-[15px] text-white/50">
                    {list.length} {list.length === 1 ? 'write-up' : 'write-ups'}
                    {view === 'event' && head.to && <> · <Link to={head.to} className="text-white/70 hover:text-white">About the event</Link></>}
                    {view === 'writer' && head.to && <> · <Link to={head.to} className="text-white/70 hover:text-white">Profile</Link></>}
                  </p>
                </div>
              </div>
              {list.length > LIMIT && (
                <button type="button" onClick={() => onToggle(key)} className="text-[15px] font-semibold text-white/70 transition hover:text-white">
                  {open ? 'Show fewer' : `Show all ${list.length}`}
                </button>
              )}
            </div>
            <div className="mt-2"><PostRows posts={shown} /></div>
          </section>
        );
      })}
    </div>
  );
}
