/* The challenge categories of Null Origin: Beyond the Earth, each with its own page at /ctf-categories/<slug>.
   `name` must match the tag in src/data/events.ts (the event page turns that tag into a link).
   `page: true` once src/content/categories/<slug>.ts exists; until then the tag stays plain text.
   No imports on purpose: api/sitemap.ts reads it too. The icons are added in src/data/ctfCategories.ts. */

export type CtfCategoryInfo = { slug: string; name: string; blurb: string; page?: boolean };

export const CTF_CATEGORY_LIST: CtfCategoryInfo[] = [
  { slug: 'satcom-rf-sdr', name: 'SATCOM, RF & SDR', blurb: 'Radio signals and satellite links: recordings, frequencies and decoding.', page: true },
  { slug: 'orbital-mechanics', name: 'Orbital Mechanics', blurb: 'How satellites move: orbits, positions and passes over the ground.', page: true },
  { slug: 'pwn', name: 'PWN', blurb: 'Find memory bugs in a program and use them to take control of it.', page: true },
  { slug: 'web-exploitation', name: 'Web Exploitation', blurb: 'Find and exploit flaws in web applications.', page: true },
  { slug: 'reverse-engineering', name: 'Reverse Engineering', blurb: 'Work out what a compiled program does without its source code.', page: true },
  { slug: 'cryptography', name: 'Cryptography', blurb: 'Break weak or misused encryption.', page: true },
  { slug: 'forensics', name: 'Forensics', blurb: 'Investigate files, logs, captures and memory for evidence.', page: true },
  { slug: 'osint', name: 'OSINT', blurb: 'Use public information such as photos, maps and old web pages to answer questions.', page: true },
  { slug: 'gnss', name: 'GNSS', blurb: 'Satellite navigation data: positions, tracks and time.', page: true },
];

export const CATEGORY_BASE = '/ctf-categories';
export const categoryPath = (slug: string) => `${CATEGORY_BASE}/${slug}`;
/** Paths of the category pages that exist (prerender, sitemap). */
export const CATEGORY_PATHS = CTF_CATEGORY_LIST.filter((c) => c.page).map((c) => categoryPath(c.slug));
