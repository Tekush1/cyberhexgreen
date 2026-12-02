// RSS feed of the blog, served at /feed.xml (and /rss.xml) via rewrites in vercel.json.
// Feed readers, news aggregators and search engines use it to pick up new posts quickly.

const SITE = 'https://cyberhx.com';

const x = (s: unknown) =>
  String(s ?? '').replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c] as string));

type Row = {
  title: string; slug: string; excerpt: string | null; category: string | null; author_name: string | null;
  published_at: string | null; updated_at: string | null; cover_image: string | null; tags: string[] | null;
};

async function posts(): Promise<Row[]> {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(
      `${url}/rest/v1/blog_posts?select=title,slug,excerpt,category,author_name,published_at,updated_at,cover_image,tags&status=eq.published&order=published_at.desc&limit=50`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    return res.ok ? ((await res.json()) as Row[]) : [];
  } catch {
    return [];
  }
}

const rfc822 = (iso: string | null) => (iso ? new Date(iso) : new Date()).toUTCString();
const isAnon = (n: string | null) => !n || /^(anon|anonymous|unknown)$/i.test(n.trim());

export default async function handler(_req: any, res: any) {
  const rows = await posts();
  const items = rows
    .filter((p) => /^[a-z0-9-]+$/i.test(p.slug))
    .map((p) => {
      const link = `${SITE}/blog/${p.slug}`;
      const img = p.cover_image && /^https?:\/\//.test(p.cover_image) ? `<media:content url="${x(p.cover_image)}" medium="image"/>` : '';
      return `<item><title>${x(p.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${rfc822(p.published_at)}</pubDate><dc:creator>${x(isAnon(p.author_name) ? 'CyberHx contributor' : p.author_name)}</dc:creator>${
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
