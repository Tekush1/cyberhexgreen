// Server-rendered event pages (/events/:slug) for crawlers and link-preview bots only, via a
// user-agent rewrite in vercel.json (same idea as api/prerender.ts for blog posts). People always
// get the React page. Title, description and Event structured data come from src/data/eventSeo.ts,
// so this copy always matches what the React page says.

import { eventBySlug, events, entryLabel, hasCount, playersText } from '../src/data/events.js';
import { absImage, eventBreadcrumb, eventDescription, eventFaqJsonLd, eventImage, eventJsonLd, eventKeywords, eventTitle, eventUrl, SITE } from '../src/data/eventSeo.js';

const esc = (s: string) => String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' }[c] as string));
const ld = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

async function writeups(slug: string): Promise<{ title: string; slug: string; author_name: string }[]> {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const r = await fetch(`${url}/rest/v1/blog_posts?select=title,slug,author_name&status=eq.published&event_slug=eq.${encodeURIComponent(slug)}&order=published_at.desc&limit=20`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    return r.ok ? ((await r.json()) as { title: string; slug: string; author_name: string }[]) : [];
  } catch {
    return [];
  }
}

export default async function handler(req: any, res: any) {
  const slug = String(req.query?.slug || '').toLowerCase();
  const e = eventBySlug(slug);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=600, s-maxage=3600, stale-while-revalidate=86400');
  res.setHeader('Vary', 'User-Agent');
  if (!e) {
    return res.status(404).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Event not found · CyberHx</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}/events"></head><body>Event not found. <a href="${SITE}/events">See all CyberHx events</a>.</body></html>`);
  }
  const posts = await writeups(e.slug);
  // view=register: link previews for cyberhx.com/<event>?registrationform (shared referral links; not indexed).
  // view=leaderboard: cyberhx.com/<event>/leaderboard.
  const view = String(req.query?.view || '');
  const open = e.status !== 'completed' && !!e.register && e.entry !== 'Private';
  const title = view === 'register' ? `Register your team · ${e.title} ${e.startDate.slice(0, 4)} | CyberHx`
    : view === 'leaderboard' ? `Referral Leaderboard · ${e.title} | CyberHx` : eventTitle(e);
  const desc = view === 'register' ? `Free registration for ${e.title}: a 24-hour online space security CTF in ${e.date} for teams of 1 to 4 from any country. Every player gets a verified boarding pass.`
    : view === 'leaderboard' ? `The students, faculty and universities bringing the most teams to ${e.title}.` : eventDescription(e);
  const url = view === 'leaderboard' ? `${SITE}/${e.slug}/leaderboard` : eventUrl(e);
  const robots = view === 'register' ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  const img = eventImage(e);
  const faq = open && !view ? eventFaqJsonLd(e) : null;
  const facts = [
    ['Date', e.date], ['Duration', e.duration], [hasCount(e) ? 'Players' : 'Entry', hasCount(e) ? playersText(e) : entryLabel(e) || e.participants],
    ['Prizes', e.prize], ['Where', e.location],
  ].filter(([, v]) => v);
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="${esc(eventKeywords(e))}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CyberHx">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(img)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(e.title)}">
${view ? '' : `<script type="application/ld+json">${ld(eventJsonLd(e))}</script>
<script type="application/ld+json">${ld(eventBreadcrumb(e))}</script>`}
${faq ? `<script type="application/ld+json">${ld(faq)}</script>` : ''}
</head>
<body>
<article>
<nav><a href="${SITE}/">Home</a> › <a href="${SITE}/events">Events</a> › ${esc(e.title)}</nav>
<h1>${esc(e.title)}</h1>
<p>${esc(e.subtitle)}</p>
${e.note ? `<p>${esc(e.note)}</p>` : ''}
<img src="${esc(absImage(e.image))}" alt="${esc(e.title)} artwork" width="969" height="431">
<dl>${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
<h2>About ${esc(e.title)}</h2>
<p>${esc(e.description)}</p>
${e.highlights?.length ? `<ul>${e.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
<p>Categories: ${e.tags.map(esc).join(', ')}</p>
${open && !view && e.faq?.length ? `<h2>How registration works</h2><ol><li>Register your team: free, 1 to 4 players, each email in one team only.</li><li>Get your boarding pass: a mission pass with a QR code that proves you are registered.</li><li>Bring more teams with your referral link and climb the <a href="${SITE}/${e.slug}/leaderboard">referral leaderboard</a>.</li><li>Get ready to play: the captain gets the start time and login details by email.</li></ol>
<h2>Frequently asked questions</h2>${e.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}
${e.register && e.status !== 'completed' && e.entry !== 'Private' ? `<p><a href="${esc(e.register)}">Register for ${esc(e.title)}</a></p>` : ''}
${e.social?.leaderboard ? `<p><a href="${esc(e.social.leaderboard)}">${esc(e.title)} leaderboard</a></p>` : ''}
${posts.length ? `<h2>${esc(e.title)} write-ups</h2><ul>${posts.map((p) => `<li><a href="${SITE}/blog/${esc(p.slug)}">${esc(p.title)}</a> · ${esc(p.author_name)}</li>`).join('')}</ul>` : ''}
<h2>More CTFs by CyberHx</h2>
<ul>${events.filter((x) => x.slug !== e.slug).map((x) => `<li><a href="${SITE}/events/${x.slug}">${esc(x.title)}</a> · ${esc(x.date)}</li>`).join('')}</ul>
<p><a href="${SITE}/host-your-ctf">Host your own CTF with CyberHx</a></p>
</article>
</body>
</html>`;
  return res.status(200).send(html);
}
