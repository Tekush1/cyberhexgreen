import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Lock } from 'lucide-react';
import { Seo } from '../features/seo/Seo';
import { RegionsSection } from '../components/events/RegionsSection';
import { DiscordBand } from '../components/events/DiscordBand';
import { FINALE_PATH, FINALE_PER_REGION } from '../data/regions';

/* cyberhx.com/beyond-the-earth/grand-finale: how teams reach the Beyond the Earth 2027 Grand Finale.
   Six regions (top 10 of each), more routes that unlock on their reveal dates, FAQ, Register + Discord.
   White page, scoped class names (not Tailwind), so the automatic light theme leaves it as designed. */

const SITE = 'https://cyberhx.com';

/** "More ways to the Grand Finale" (locked route cards): hidden for now by the owner (2026-12-11). Set to true to bring it back. */
const SHOW_ROUTES = false;

/** More ways into the Grand Finale. Each stays locked until its reveal date (IST), then the owner fills in the details. */
const ROUTES: { title: string; teaser: string; reveal: string }[] = [
  { title: 'Student teams', teaser: 'A route for teams of college students.', reveal: '2027-01-05' },
  { title: 'Partner institutes', teaser: 'A route for teams from our partner institutes.', reveal: '2027-01-12' },
  { title: 'Partner clubs', teaser: 'A route for players from our partner clubs.', reveal: '2027-01-19' },
  { title: 'All-women teams', teaser: 'A route for all-women teams.', reveal: '2027-01-28' },
  { title: 'Pentest Lab leaderboard', teaser: 'A route through the pentestlab.cyberhx.com leaderboard.', reveal: '2027-02-02' },
  { title: 'Creator teams', teaser: 'A route through our creator partners.', reveal: '2027-02-09' },
];

const FAQ: { q: string; a: string }[] = [
  { q: 'How do teams reach the Beyond the Earth Grand Finale?', a: `Every team plays the global qualifier on Saturday 27 February 2027, 04:30 to 16:30 UTC. The top ${FINALE_PER_REGION} teams of each of the six regions earn a place in the Grand Finale.` },
  { q: 'Which region is my team in?', a: 'Your region comes from the country on your team\'s registration. Use "Which region are you in?" on this page to check.' },
  { q: 'When is the Grand Finale?', a: 'The date will be announced on this page and on the CyberHx Discord.' },
  { q: 'What time does the qualifier start where I live?', a: 'The qualifier runs from 04:30 to 16:30 UTC, which is 10:00 AM to 10:00 PM in India. Open your region to see the local time in its main cities.' },
  { q: 'Is the qualifier free to play?', a: 'Yes. Registration is free for teams of 1 to 4 players from any country.' },
  { q: 'Where are updates posted first?', a: 'On the CyberHx Discord: start times, rule updates, hints and help from the CyberHx team.' },
];

const revealLabel = (d: string) => new Date(`${d}T00:00:00+05:30`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });

export default function GrandFinalePage() {
  // Days left until each reveal: counted in the browser only, so the prerendered page and the app agree.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); }, []);

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Events', item: `${SITE}/events` },
        { '@type': 'ListItem', position: 3, name: 'Null Origin: Beyond the Earth', item: `${SITE}/events/beyond-the-earth` },
        { '@type': 'ListItem', position: 4, name: 'Road to the Grand Finale', item: `${SITE}${FINALE_PATH}` },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <article className="gf">
      <Seo
        title="Road to the Grand Finale · Beyond the Earth 2027 | CyberHx"
        description={`Six regions, one champion. The top ${FINALE_PER_REGION} teams of each region in the Beyond the Earth 2027 qualifier on 27 February 2027 reach the Grand Finale. Find your region and your local qualifier time.`}
        path={FINALE_PATH}
        keywords="Beyond the Earth grand finale, space CTF grand finale, CTF regions, CyberHx CTF 2027, Null Origin CTF"
        jsonLd={jsonLd}
      />
      <style>{CSS}</style>
      <div className="gf-wrap">
        <nav aria-label="Breadcrumb" className="gf-crumbs">
          <Link to="/">Home</Link><ChevronRight size={13} aria-hidden />
          <Link to="/events">Events</Link><ChevronRight size={13} aria-hidden />
          <Link to="/events/beyond-the-earth">Beyond the Earth</Link><ChevronRight size={13} aria-hidden />
          <span>Grand Finale</span>
        </nav>

        <RegionsSection asH1 deepLink note={<>Grand Finale date: announced soon on Discord</>} />

        {SHOW_ROUTES && <section aria-labelledby="gf-more" className="gf-sec">
          <p className="gf-eyebrow">More ways to the Grand Finale</p>
          <h2 id="gf-more" className="gf-h2">Six more routes. Unlocking soon.</h2>
          <p className="gf-sub">Each route opens on its reveal date. Join the Discord to hear first.</p>
          <ul className="gf-locks">
            {ROUTES.map((r) => {
              const at = new Date(`${r.reveal}T00:00:00+05:30`).getTime();
              const days = now === null ? null : Math.ceil((at - now) / 86400000);
              return (
                <li key={r.title}>
                  <span className="gf-lock-ic"><Lock size={18} aria-hidden /></span>
                  <h3>{r.title}</h3>
                  <p>{r.teaser}</p>
                  <span className="gf-bars" aria-hidden><i /><i /></span>
                  <span className="gf-lock-foot">
                    <span className="gf-date">Reveals {revealLabel(r.reveal)}</span>
                    {days !== null && days > 0 && <span className="gf-days">in {days} {days === 1 ? 'day' : 'days'}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>}

        <section className="gf-sec">
          <DiscordBand />
        </section>

        <section aria-labelledby="gf-faq" className="gf-sec">
          <h2 id="gf-faq" className="gf-h2">Questions</h2>
          <div className="gf-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="gf-cta">
          <div>
            <h2>Your road starts with the qualifier.</h2>
            <p>Free for teams of 1 to 4 players from any country. Saturday 27 February 2027.</p>
          </div>
          <Link to="/beyond-the-earth?registrationform" className="gf-btn">Register your team <ArrowRight size={17} aria-hidden /></Link>
        </section>
      </div>
    </article>
  );
}

const CSS = `
.gf{background:#fff;color:#1d1d1f;font-family:Inter,'Archivo',system-ui,sans-serif;padding:96px 0 80px}
.gf-wrap{max-width:1240px;margin:0 auto;padding:0 16px}
.gf-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:13px;color:#86868b;padding-top:8px}
.gf-crumbs a{color:#86868b;text-decoration:none}.gf-crumbs a:hover{color:#1d1d1f}.gf-crumbs span{color:#1d1d1f}
.gf .rgn{margin-top:28px}
.gf-sec{margin-top:72px}
.gf-eyebrow{margin:0;font-size:12.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#86868b}
.gf-h2{margin:8px 0 0;font-size:clamp(28px,4vw,44px);line-height:1.06;letter-spacing:-.04em;font-weight:800}
.gf-sub{margin:12px 0 0;font-size:16.5px;line-height:1.6;color:#6e6e73}
.gf-locks{list-style:none;padding:0;margin:24px 0 0;display:grid;gap:14px;grid-template-columns:1fr}
@media(min-width:640px){.gf-locks{grid-template-columns:1fr 1fr}}
@media(min-width:1024px){.gf-locks{grid-template-columns:repeat(3,1fr)}}
.gf-locks li{position:relative;display:flex;flex-direction:column;padding:20px;border-radius:24px;background:#fff;border:1px dashed #d2d2d7;overflow:hidden}
.gf-locks li:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(135deg,rgba(0,0,0,.018) 0 10px,transparent 10px 20px)}
.gf-lock-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#111;color:#fff}
.gf-locks h3{margin:14px 0 0;font-size:20px;letter-spacing:-.025em;font-weight:800}
.gf-locks p{margin:6px 0 0;font-size:14px;line-height:1.5;color:#6e6e73}
.gf-bars{display:flex;flex-direction:column;gap:7px;margin-top:14px}
.gf-bars i{display:block;height:10px;border-radius:6px;background:linear-gradient(90deg,#ececf0,#f5f5f7);filter:blur(.4px)}
.gf-bars i:last-child{width:64%}
.gf-lock-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:18px}
.gf-date{display:inline-flex;align-items:center;padding:7px 12px;border-radius:999px;background:#111;color:#fff;font-size:12.5px;font-weight:700}
.gf-days{font-size:12.5px;font-weight:600;color:#86868b}
.gf-faq{margin-top:18px;display:grid;gap:10px;max-width:860px}
.gf-faq details{border-radius:18px;background:#f5f5f7;padding:2px 20px}
.gf-faq summary{cursor:pointer;list-style:none;padding:16px 0;font-size:16px;font-weight:700;letter-spacing:-.01em;display:flex;justify-content:space-between;gap:12px}
.gf-faq summary::-webkit-details-marker{display:none}
.gf-faq summary:after{content:"+";font-size:22px;line-height:1;color:#86868b}
.gf-faq details[open] summary:after{content:"–"}
.gf-faq p{margin:0 0 16px;font-size:15px;line-height:1.6;color:#424245}
.gf-cta{margin-top:72px;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:30px 32px;border-radius:28px;background:#111;color:#fff}
.gf-cta h2{margin:0;font-size:clamp(22px,3vw,30px);letter-spacing:-.03em}
.gf-cta p{margin:6px 0 0;color:rgba(255,255,255,.68);font-size:15px}
.gf-btn{flex:none;display:inline-flex;align-items:center;gap:8px;height:52px;padding:0 24px;border-radius:15px;background:#fff;color:#111;font-weight:750;font-size:15.5px;text-decoration:none}
@media(max-width:720px){.gf-cta{flex-direction:column;align-items:stretch;padding:24px}.gf-btn{justify-content:center}}
`;
