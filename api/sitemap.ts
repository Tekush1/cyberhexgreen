// Dynamic XML sitemap: static pages + every published blog post. Also the blog's RSS feed (?feed=1, see below).
// Served at /sitemap.xml via a rewrite in vercel.json. Google reads this to
// discover and re-crawl posts, so new posts show up without any manual step.

import { events } from '../src/data/events.js';
import { CATEGORY_PATHS } from '../src/data/ctfCategoryList.js';
import { BLOG_SECTIONS } from '../shared/blogSections.js';
import { LANGS, LANG_TAGS, isTranslated, localize } from '../src/i18n/locales.js';

const SITE = 'https://cyberhx.com';

const STATIC: { path: string; priority: number; changefreq: string }[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/blog', priority: 0.9, changefreq: 'daily' },
  // Each blog section is a page of its own (/blog/news, /blog/writeups, …).
  ...BLOG_SECTIONS.map((s) => ({ path: `/blog/${s.slug}`, priority: 0.8, changefreq: 'daily' })),
  { path: '/blog/writers', priority: 0.6, changefreq: 'weekly' },
  { path: '/host-your-ctf', priority: 0.9, changefreq: 'weekly' },
  { path: '/how-to-organize-a-ctf', priority: 0.9, changefreq: 'monthly' },
  { path: '/low-cost-ctf', priority: 0.9, changefreq: 'monthly' },
  { path: '/capt', priority: 0.9, changefreq: 'monthly' },
  { path: '/cppt', priority: 0.9, changefreq: 'monthly' },
  { path: '/learn', priority: 0.8, changefreq: 'monthly' },
  { path: '/how-to-start-ctf', priority: 0.8, changefreq: 'monthly' },
  { path: '/pentest-tools', priority: 0.8, changefreq: 'monthly' },
  { path: '/mitre-attack-lab', priority: 0.8, changefreq: 'monthly' },
  { path: '/capt-exam', priority: 0.8, changefreq: 'monthly' },
  { path: '/space-security-ctf', priority: 0.8, changefreq: 'monthly' },
  // The Beyond the Earth challenge categories, one page each (src/pages/CategoryPage.tsx).
  ...CATEGORY_PATHS.map((path) => ({ path, priority: 0.7, changefreq: 'monthly' })),
  { path: '/penetration-testing-cost', priority: 0.8, changefreq: 'monthly' },
  { path: '/guides', priority: 0.8, changefreq: 'monthly' },
  { path: '/what-is-a-ctf', priority: 0.8, changefreq: 'monthly' },
  { path: '/bug-bounty-roadmap', priority: 0.8, changefreq: 'monthly' },
  { path: '/partnership', priority: 0.7, changefreq: 'monthly' },
  { path: '/ctf-calendar', priority: 0.8, changefreq: 'weekly' },
  { path: '/holiday-hacking-challenges', priority: 0.8, changefreq: 'weekly' },
  { path: '/ctfd-alternatives', priority: 0.8, changefreq: 'monthly' },
  { path: '/campus-partners', priority: 0.8, changefreq: 'weekly' },
  { path: '/santa', priority: 0.6, changefreq: 'weekly' },
  { path: '/ctf-checklist', priority: 0.8, changefreq: 'monthly' },
  { path: '/ctf-formats', priority: 0.8, changefreq: 'monthly' },
  { path: '/ctf-challenge-categories', priority: 0.8, changefreq: 'monthly' },
  { path: '/ai-proof-ctf-challenges', priority: 0.8, changefreq: 'monthly' },
  { path: '/ctf-anti-cheat', priority: 0.8, changefreq: 'monthly' },
  { path: '/ctf-rules-template', priority: 0.8, changefreq: 'monthly' },
  { path: '/ctf-sponsorship', priority: 0.8, changefreq: 'monthly' },
  { path: '/college-ctf', priority: 0.8, changefreq: 'monthly' },
  { path: '/corporate-ctf', priority: 0.8, changefreq: 'monthly' },
  { path: '/events', priority: 0.8, changefreq: 'weekly' },
  { path: '/certifications', priority: 0.8, changefreq: 'monthly' },
  { path: '/companies', priority: 0.8, changefreq: 'monthly' },
  { path: '/reviews', priority: 0.7, changefreq: 'weekly' },
  { path: '/pricing', priority: 0.9, changefreq: 'monthly' },
  { path: '/academy', priority: 0.9, changefreq: 'monthly' },
  { path: '/universities', priority: 0.9, changefreq: 'monthly' },
  { path: '/ambassadors', priority: 0.8, changefreq: 'monthly' },
  { path: '/about', priority: 0.6, changefreq: 'monthly' },
  { path: '/contact', priority: 0.6, changefreq: 'monthly' },
  { path: '/collaborations', priority: 0.5, changefreq: 'monthly' },
  { path: '/hall-of-fame', priority: 0.5, changefreq: 'monthly' },
  { path: '/responsible-disclosure', priority: 0.5, changefreq: 'yearly' },
  { path: '/privacy', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms', priority: 0.3, changefreq: 'yearly' },
];

const xmlEscape = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c] as string));

type Row = { slug: string; published_at: string | null; updated_at: string | null; cover_image: string | null; category: string | null };

async function posts(): Promise<Row[]> {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(
      `${url}/rest/v1/blog_posts?select=slug,published_at,updated_at,cover_image,category&status=eq.published&order=published_at.desc&limit=5000`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    if (!res.ok) return [];
    return (await res.json()) as Row[];
  } catch {
    return [];
  }
}

async function authors(): Promise<{ slug: string; last_post: string | null }[]> {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(`${url}/rest/v1/blog_authors?select=slug,last_post&limit=2000`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    if (!res.ok) return [];
    return ((await res.json()) as { slug: string; last_post: string | null }[]).filter((a) => /^[a-z0-9-]+$/.test(a.slug));
  } catch {
    return [];
  }
}

// ---------- RSS feed of the blog: /feed.xml and /rss.xml (vercel.json rewrites to /api/sitemap?feed=1). ----------
// It lives in this file because the plan allows 12 serverless functions and a file of its own would be the 13th.

const x = (s: unknown) =>
  String(s ?? '').replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c] as string));

type FeedRow = {
  title: string; slug: string; excerpt: string | null; category: string | null; author_name: string | null;
  published_at: string | null; updated_at: string | null; cover_image: string | null; tags: string[] | null;
};

async function feedPosts(): Promise<FeedRow[]> {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(
      `${url}/rest/v1/blog_posts?select=title,slug,excerpt,category,author_name,published_at,updated_at,cover_image,tags&status=eq.published&order=published_at.desc&limit=50`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    return res.ok ? ((await res.json()) as FeedRow[]) : [];
  } catch {
    return [];
  }
}

const rfc822 = (iso: string | null) => (iso ? new Date(iso) : new Date()).toUTCString();
const feedAnon = (n: string | null) => !n || /^(anon|anonymous|unknown)$/i.test(n.trim());

async function feed(res: any) {
  const rows = await feedPosts();
  const items = rows
    .filter((p) => /^[a-z0-9-]+$/i.test(p.slug))
    .map((p) => {
      const link = `${SITE}/blog/${p.slug}`;
      const img = p.cover_image && /^https?:\/\//.test(p.cover_image) ? `<media:content url="${x(p.cover_image)}" medium="image"/>` : '';
      return `<item><title>${x(p.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${rfc822(p.published_at)}</pubDate><dc:creator>${x(feedAnon(p.author_name) ? 'CyberHx contributor' : p.author_name)}</dc:creator>${
        p.category ? `<category>${x(p.category)}</category>` : ''
      }${(p.tags || []).slice(0, 8).map((t) => `<category>${x(t)}</category>`).join('')}<description>${x(String(p.excerpt || '').replace(/\s+/g, ' ').trim())}</description>${img}</item>`;
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>CyberHx Blog</title>
<link>${SITE}/blog</link>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
<description>CTF write-ups, news, tutorials, scam alerts and security research from the CyberHx community.</description>
<language>en</language>
<lastBuildDate>${rfc822(rows[0]?.updated_at || rows[0]?.published_at || null)}</lastBuildDate>
<image><url>${SITE}/logo-square.png</url><title>CyberHx Blog</title><link>${SITE}/blog</link></image>
${items.join('\n')}
</channel>
</rss>`;

  res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=900, s-maxage=900, stale-while-revalidate=86400');
  res.status(200).send(xml);
}

export default async function handler(req: any, res: any) {
  if (req?.query?.feed !== undefined) return feed(res);
  const rows = await posts();
  const today = new Date().toISOString().slice(0, 10);
  // <lastmod> only where the date is real. Stamping every page with today's date teaches search engines to ignore it.
  const day = (iso?: string | null) => (iso || '').slice(0, 10);
  const newest = rows.reduce((d, p) => (day(p.updated_at || p.published_at) > d ? day(p.updated_at || p.published_at) : d), '');
  const newestIn = (cats: string[]) => rows.reduce((d, p) => (p.category && cats.includes(p.category) && day(p.updated_at || p.published_at) > d ? day(p.updated_at || p.published_at) : d), '');
  const lastmodOf = (path: string): string | null => {
    if (path === '/blog') return newest || null;
    const sec = BLOG_SECTIONS.find((s) => path === `/blog/${s.slug}`);
    return sec ? newestIn(sec.categories) || null : null;
  };
  const mod = (d: string | null) => (d ? `<lastmod>${d}</lastmod>` : '');

  // Translated pages (/es/pricing, …): every version lists all the others, English being the default.
  const alternates = (path: string) =>
    [`<xhtml:link rel="alternate" hreflang="en" href="${SITE}${path}"/>`, `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${path}"/>`]
      .concat(LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${LANG_TAGS[l]}" href="${SITE}${localize(path, l)}"/>`))
      .join('');
  const urls: string[] = [];
  for (const p of STATIC) {
    // A blog section with nothing published yet is left out (its page says "noindex" until it has a post).
    const sec = BLOG_SECTIONS.find((s) => p.path === `/blog/${s.slug}`);
    if (sec && rows.length && !newestIn(sec.categories)) continue;
    const alt = isTranslated(p.path) ? alternates(p.path) : '';
    const lm = mod(lastmodOf(p.path));
    urls.push(`  <url><loc>${SITE}${p.path}</loc>${lm}<changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority>${alt}</url>`);
    if (alt) for (const l of LANGS) urls.push(`  <url><loc>${SITE}${localize(p.path, l)}</loc>${lm}<changefreq>${p.changefreq}</changefreq><priority>${Math.max(0.5, p.priority - 0.1).toFixed(1)}</priority>${alt}</url>`);
  }

  // One page per CTF (/events/<slug>): searching an event's name should land on it.
  for (const e of events) {
    urls.push(`  <url><loc>${SITE}/events/${xmlEscape(e.slug)}</loc>${e.status === 'completed' ? '' : `<lastmod>${today}</lastmod>`}<changefreq>${e.status === 'completed' ? 'monthly' : 'daily'}</changefreq><priority>${e.status === 'completed' ? 0.7 : 0.9}</priority></url>`);
    // Live referral leaderboard while registration is open (cyberhx.com/<event>/leaderboard).
    if (e.slug === 'beyond-the-earth' && e.status !== 'completed') urls.push(`  <url><loc>${SITE}/${xmlEscape(e.slug)}/leaderboard</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>0.6</priority></url>`);
    // Road to the Grand Finale: regions and routes (src/pages/GrandFinalePage.tsx).
    if (e.slug === 'beyond-the-earth' && e.status !== 'completed') urls.push(`  <url><loc>${SITE}/beyond-the-earth/grand-finale</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`);
  }

  // Writer pages (/blog/author/<slug>) for everyone with a published post.
  for (const a of await authors()) {
    urls.push(`  <url><loc>${SITE}/blog/author/${xmlEscape(a.slug)}</loc><lastmod>${(a.last_post || '').slice(0, 10) || today}</lastmod><changefreq>weekly</changefreq><priority>0.5</priority></url>`);
  }

  for (const p of rows) {
    const lastmod = (p.updated_at || p.published_at || '').slice(0, 10) || today;
    const img =
      p.cover_image && /^https?:\/\//.test(p.cover_image)
        ? `<image:image><image:loc>${xmlEscape(p.cover_image)}</image:loc></image:image>`
        : '';
    urls.push(
      `  <url><loc>${SITE}/blog/${xmlEscape(p.slug)}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority>${img}</url>`,
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(xml);
}
