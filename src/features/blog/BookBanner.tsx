import { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TZ_REGION } from '../../lib/currency';

/* Kushagra Dwivedi's book, shown at the top of the blog. Paperback in India (Amazon.in, Flipkart);
   Kindle edition on Amazon everywhere else. Other stores link to a search for the book, which always lands on it. */

const Q = 'Rootkit+The+Art+of+Losing+System+Kushagra+Dwivedi';
type Store = { id: string; country: string; label: string; url: string; regions: string[] };

const amazon = (id: string, country: string, tld: string, regions: string[]): Store =>
  ({ id, country, label: `amazon.${tld}`, url: `https://www.amazon.${tld}/s?k=${Q}`, regions });

const STORES: Store[] = [
  { id: 'in', country: 'India', label: 'amazon.in', url: 'https://www.amazon.in/Rootkit-Losing-System-Kushagra-Dwivedi/dp/B0HRTR91ZC', regions: ['IN'] },
  { id: 'in-fk', country: 'India', label: 'Flipkart', url: 'https://www.flipkart.com/rootkit-art-losing-system/p/itmc5bde212918db', regions: [] },
  amazon('us', 'United States', 'com', ['US']),
  amazon('uk', 'United Kingdom', 'co.uk', ['GB', 'IE']),
  amazon('ca', 'Canada', 'ca', ['CA']),
  amazon('au', 'Australia', 'com.au', ['AU', 'NZ']),
  amazon('de', 'Germany', 'de', ['DE', 'AT', 'CH']),
  amazon('fr', 'France', 'fr', ['FR', 'BE', 'LU']),
  amazon('es', 'Spain', 'es', ['ES', 'PT']),
  amazon('it', 'Italy', 'it', ['IT']),
  amazon('nl', 'Netherlands', 'nl', ['NL']),
  amazon('jp', 'Japan', 'co.jp', ['JP']),
  amazon('br', 'Brazil', 'com.br', ['BR']),
  amazon('mx', 'Mexico', 'com.mx', ['MX']),
  amazon('ae', 'UAE', 'ae', ['AE', 'QA', 'KW', 'OM', 'BH']),
  amazon('sa', 'Saudi Arabia', 'sa', ['SA']),
  amazon('sg', 'Singapore', 'sg', ['SG', 'MY']),
];

function region(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ_REGION[tz]) return TZ_REGION[tz];
    for (const lang of navigator.languages ?? [navigator.language]) {
      const r = new Intl.Locale(lang).maximize().region;
      if (r) return r;
    }
  } catch {
    /* fall through */
  }
  return 'US';
}

export function BookBanner() {
  const main = useMemo(() => {
    if (typeof window === 'undefined') return STORES[0];
    const r = region();
    return STORES.find((s) => s.regions.includes(r)) ?? STORES.find((s) => s.id === 'us')!;
  }, []);
  const others = STORES.filter((s) => s !== main);

  return (
    <section aria-labelledby="book-h" className="mb-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
      <div className="flex flex-col gap-7 p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-8">
        <img src="/blog/rootkit-cover.webp" width={300} height={451} alt="Rootkit: The Art of Losing System, book cover"
          className="mx-auto w-40 shrink-0 rounded-md shadow-2xl shadow-black/50 sm:mx-0 sm:w-44" />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">New book · Kushagra Dwivedi</p>
          <h2 id="book-h" className="font-display mt-3 text-3xl text-white sm:text-4xl">Rootkit: The Art of Losing System</h2>
          <p className="mt-3 max-w-2xl leading-7 text-white/60">
            A practical guide to how stealth malware hides and how defenders find it anyway: user-mode tricks, kernel hooks, DKOM,
            eBPF rootkits, bootkits, UEFI implants and hypervisors, with cross-view detection, Volatility 3 forensics and hardening
            checklists. Detection and forensics only, no working rootkit code.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={main.url} target="_blank" rel="noopener noreferrer" className="btn btn-lime">
              Buy on {main.label} <ArrowUpRight size={17} />
            </a>
            {main.id === 'in' && (
              <a href={STORES[1].url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white/70 transition hover:text-white">
                or Flipkart
              </a>
            )}
          </div>
          <details className="mt-5 text-sm text-white/55">
            <summary className="cursor-pointer select-none font-semibold text-white/70 hover:text-white">Buy in another country</summary>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
              {others.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-lime">
                    {s.country} <span className="text-white/35">· {s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
