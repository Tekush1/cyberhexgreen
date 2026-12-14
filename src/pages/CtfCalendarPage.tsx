import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, CalendarPlus, ChevronRight, Download, Flag, Globe, Handshake, Info, Laptop, Trophy, Users } from 'lucide-react';
import { Seo } from '../features/seo/Seo';
import {
  PAST_CTFS, UPCOMING_CTFS, dayParts, googleCalendarUrl, hasTime, icsFile, longDate, timeRange, type CalendarCtf,
} from '../data/ctfCalendar';

/* /ctf-calendar: upcoming CTFs run or sponsored by CyberHx (src/data/ctfCalendar.ts), with dates in IST and UTC,
   "your time" and a countdown after load, and add-to-calendar links. Nothing is copied from CTFtime (its API terms
   forbid clones); the page sends people there for every other CTF. White guide look, like /bug-bounty-roadmap. */

const PATH = '/ctf-calendar';
const SITE = 'https://cyberhx.com';
const CTFTIME = 'https://ctftime.org/event/list/upcoming';
const ORG = { '@type': 'Organization', name: 'CyberHx', url: SITE };

const next = UPCOMING_CTFS[0];

const FAQ: { q: string; a: string }[] = [
  { q: 'Where can I find upcoming CTF competitions?', a: 'This calendar lists the CTFs that CyberHx runs or sponsors. For CTFs run by everyone else, CTFtime (ctftime.org) keeps the community calendar of upcoming CTFs.' },
  ...(next ? [{ q: 'When is the next CyberHx CTF?', a: `${next.title}: ${longDate(next.startDate)}${hasTime(next.startDate) ? `, ${timeRange(next.startDate, next.endDate, 'UTC')} UTC (${timeRange(next.startDate, next.endDate, 'Asia/Kolkata')} IST)` : ''}. ${[next.format, next.entry ? `${next.entry} entry` : '', next.team ?? ''].filter(Boolean).join(', ')}.` }] : []),
  { q: 'Can beginners take part in a CTF?', a: 'Yes. Beyond the Earth is open to students, professionals and enthusiasts from any country. If it is your first CTF, read the CyberHx guide on how to start CTF and practise first.' },
  { q: 'How do I get my CTF on this calendar?', a: 'We list CTFs that CyberHx runs or sponsors. CTFs with fewer than 1,000 participants can apply for CyberHx sponsorship at cyberhx.com/partnership, or you can run your CTF with CyberHx through Host your CTF.' },
  { q: 'How do I add a CTF to my own calendar?', a: 'Each upcoming CTF has an "Add to Google Calendar" button and a .ics file that works with Apple Calendar, Outlook and other calendar apps.' },
  { q: 'Which time zone are the dates in?', a: 'Dates and times are shown in Indian Standard Time (IST) and UTC. After the page loads, each CTF also shows its time in your own time zone.' },
];

const jsonLd = () => [
  {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'CTF calendar', url: SITE + PATH,
    description: 'Upcoming Capture the Flag (CTF) competitions run or sponsored by CyberHx.', publisher: ORG, inLanguage: 'en',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: UPCOMING_CTFS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title, url: c.page?.startsWith('http') ? c.page : SITE + (c.page ?? PATH) })),
    },
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'CyberHx', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Events', item: `${SITE}/events` }, { '@type': 'ListItem', position: 3, name: 'CTF calendar', item: SITE + PATH }],
  },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
];

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 60_000); return () => clearInterval(t); }, []);
  return now;
}

function countdown(c: CalendarCtf, now: number) {
  const s = Date.parse(c.startDate), e = Date.parse(c.endDate ?? c.startDate);
  if (now >= s && now <= e) return 'Live now';
  const d = Math.ceil((s - now) / 86400e3);
  if (d <= 0) return '';
  return d === 1 ? 'Starts tomorrow' : `In ${d} days`;
}

const localTime = (c: CalendarCtf) => {
  if (!hasTime(c.startDate)) return '';
  const f = (iso: string) => new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return `${f(c.startDate)}${c.endDate ? ` to ${new Date(c.endDate).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}` : ''} (${tz})`;
};

function downloadIcs(c: CalendarCtf) {
  const url = URL.createObjectURL(new Blob([icsFile(c)], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = `${c.key}.ics`; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const PageLink = ({ to, className, children }: { to: string; className: string; children: ReactNode }) =>
  to.startsWith('http')
    ? <a href={to} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
    : <Link to={to} className={className}>{children}</Link>;

function CtfCard({ c, now }: { c: CalendarCtf; now: number | null }) {
  const d = dayParts(c.startDate);
  const ist = timeRange(c.startDate, c.endDate, 'Asia/Kolkata');
  const utc = timeRange(c.startDate, c.endDate, 'UTC');
  const soon = now ? countdown(c, now) : '';
  return (
    <li className="cc-card">
      <div className="cc-date" aria-hidden>
        <span className="cc-wd">{d.weekday}</span><span className="cc-d">{d.day}</span><span className="cc-m">{d.month} {d.year}</span>
      </div>
      <div className="cc-body">
        <div className="cc-tags">
          <span className={`cc-pill ${c.kind === 'cyberhx' ? 'cc-pill-dark' : 'cc-pill-red'}`}>{c.kind === 'cyberhx' ? 'Run by CyberHx' : 'CyberHx sponsored'}</span>
          {c.entry && <span className="cc-pill">{c.entry} entry</span>}
          {soon && <span className="cc-pill cc-pill-live">{soon}</span>}
        </div>
        <h3 className="cc-title">{c.page ? <PageLink to={c.page} className="cc-title-a">{c.title}</PageLink> : c.title}</h3>
        <p className="cc-by">By {c.organizer}</p>
        <ul className="cc-facts">
          <li><CalendarDays size={16} aria-hidden /><span><b>{longDate(c.startDate)}</b>{ist && <> · {ist} IST ({utc} UTC)</>}</span></li>
          {now && hasTime(c.startDate) && <li><Globe size={16} aria-hidden /><span>Your time: {localTime(c)}</span></li>}
          <li><Laptop size={16} aria-hidden /><span>{c.format} · {c.where}</span></li>
          {c.team && <li><Users size={16} aria-hidden /><span>{c.team}</span></li>}
        </ul>
        {c.categories.length > 0 && <p className="cc-cats">{c.categories.join(' · ')}</p>}
        <div className="cc-btns">
          {c.register && <a href={c.register} className="cc-btn">Register <ArrowRight size={16} aria-hidden /></a>}
          {c.page && <PageLink to={c.page} className="cc-btn cc-btn-ghost">Event page</PageLink>}
          <a href={googleCalendarUrl(c)} className="cc-btn cc-btn-ghost" target="_blank" rel="noopener noreferrer"><CalendarPlus size={16} aria-hidden />Add to Google Calendar</a>
          <button type="button" className="cc-btn cc-btn-ghost" onClick={() => downloadIcs(c)}><Download size={16} aria-hidden />.ics</button>
        </div>
      </div>
    </li>
  );
}

const ORGANIZER = [
  { Icon: Trophy, title: 'Get prizes for your CTF', text: 'CTFs under 1,000 participants can get Pentest Lab vouchers for their top three teams.', to: '/partnership' },
  { Icon: Flag, title: 'Run your CTF with CyberHx', text: 'Platform, challenges and support, and a place on this calendar.', to: '/host-your-ctf' },
  { Icon: BookOpen, title: 'How to organize a CTF', text: 'A step-by-step guide for first-time organizers.', to: '/how-to-organize-a-ctf' },
];

export default function CtfCalendarPage() {
  const now = useNow();
  return (
    <article className="cc">
      <style>{CSS}</style>
      <Seo
        title="CTF Calendar 2027: Upcoming CTF Competitions | CyberHx"
        description="Upcoming CTF competitions run and sponsored by CyberHx, with dates in IST and UTC and add-to-calendar links. Free online CTFs for students and teams worldwide."
        path={PATH}
        keywords="ctf calendar, upcoming ctf, upcoming ctf competitions, ctf events 2027, ctf competitions 2027, online ctf 2027, free ctf competitions, ctf for students, international ctf, cyberhx ctf, beyond the earth ctf"
        jsonLd={jsonLd()}
      />
      <div className="cc-wrap">
        <nav aria-label="Breadcrumb" className="cc-crumbs">
          {[['Home', '/'], ['Events', '/events']].map(([l, to]) => <Fragment key={to}><Link to={to}>{l}</Link><ChevronRight size={13} aria-hidden /></Fragment>)}
          <span aria-current="page">CTF calendar</span>
        </nav>

        <header className="cc-hero">
          <div>
            <p className="cc-eyebrow"><span className="cc-mini"><CalendarDays size={15} aria-hidden /></span>Events · CTF calendar</p>
            <h1 className="cc-h1">CTF calendar: upcoming CTF competitions</h1>
            <p className="cc-lead">Capture the Flag competitions that CyberHx runs or sponsors, with times in IST and UTC and one-click add to your calendar. For CTFs run by everyone else, see the community calendar on <a href={CTFTIME} target="_blank" rel="noopener noreferrer" className="cc-a">CTFtime</a>.</p>
            <div className="cc-hero-btns">
              <a href="#upcoming" className="cc-btn">See upcoming CTFs <ArrowRight size={16} aria-hidden /></a>
              <Link to="/partnership" className="cc-btn cc-btn-ghost"><Handshake size={16} aria-hidden />List your CTF</Link>
            </div>
          </div>
          {next && (
            <div className="cc-art" aria-hidden>
              <div className="cc-cal">
                <div className="cc-cal-top"><span>{dayParts(next.startDate).month.toUpperCase()}</span><span>{dayParts(next.startDate).year}</span></div>
                <div className="cc-cal-d">{dayParts(next.startDate).day}</div>
                <div className="cc-cal-t">{next.title}</div>
                <div className="cc-cal-s">{timeRange(next.startDate, next.endDate, 'UTC')} UTC</div>
              </div>
              <div className="cc-toast"><CalendarPlus size={16} /><span><b>Added to calendar</b><small>Reminder set</small></span></div>
            </div>
          )}
        </header>

        <section id="upcoming" className="cc-sec" aria-labelledby="cc-up-h">
          <h2 id="cc-up-h" className="cc-h2">Upcoming CTFs</h2>
          {UPCOMING_CTFS.length
            ? <ul className="cc-list">{UPCOMING_CTFS.map((c) => <CtfCard key={c.key} c={c} now={now} />)}</ul>
            : <p className="cc-p">No upcoming CTFs are listed right now. Follow <a href="https://www.instagram.com/cyberhx__" target="_blank" rel="noopener noreferrer" className="cc-a">@cyberhx__</a> to hear about the next one.</p>}
          <div className="cc-note"><Info size={19} aria-hidden /><p>This calendar lists only CTFs that CyberHx runs or sponsors. For every other upcoming CTF, see <a href={CTFTIME} target="_blank" rel="noopener noreferrer" className="cc-a">CTFtime's upcoming events</a>. This December, see also the <Link to="/holiday-hacking-challenges" className="cc-a">free holiday hacking challenges</Link>.</p></div>
        </section>

        <section className="cc-sec" aria-labelledby="cc-org-h">
          <h2 id="cc-org-h" className="cc-h2">Running a CTF?</h2>
          <p className="cc-p">CTFs appear here when CyberHx runs them or sponsors them.</p>
          <ul className="cc-org">
            {ORGANIZER.map(({ Icon, title, text, to }) => (
              <li key={to}><Link to={to} className="cc-org-card"><span className="cc-ic"><Icon size={20} aria-hidden /></span><span className="cc-org-t">{title}</span><span className="cc-org-d">{text}</span><ArrowUpRight className="cc-go" size={17} aria-hidden /></Link></li>
            ))}
          </ul>
        </section>

        {PAST_CTFS.length > 0 && (
          <section className="cc-sec" aria-labelledby="cc-past-h">
            <h2 id="cc-past-h" className="cc-h2">Past CyberHx CTFs</h2>
            <ul className="cc-past">
              {PAST_CTFS.map((p) => (
                <li key={p.key}><Link to={p.page} className="cc-past-row">
                  <span className="cc-past-t">{p.title}</span>
                  <span className="cc-past-m">{[p.date, p.where, p.players].filter(Boolean).join(' · ')}</span>
                  <ArrowUpRight size={16} aria-hidden />
                </Link></li>
              ))}
            </ul>
          </section>
        )}

        <section id="faq" className="cc-sec" aria-labelledby="cc-faq-h">
          <h2 id="cc-faq-h" className="cc-h2">Questions people ask</h2>
          <div className="cc-faq">
            {FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
          <p className="cc-p cc-more">New to CTFs? Start with <Link to="/what-is-a-ctf" className="cc-a">What is CTF?</Link> and <Link to="/how-to-start-ctf" className="cc-a">how to start CTF</Link>.</p>
        </section>
      </div>
    </article>
  );
}

const CSS = `
.cc{background:#fff;color:#1d1d1f;padding:96px 0 90px;font-family:Inter,'Archivo',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.cc-wrap{max-width:1080px;margin:0 auto;padding:0 18px}
.cc-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:13.5px;color:#86868b;padding:8px 2px 0}
.cc-crumbs a{color:#6e6e73;text-decoration:none}.cc-crumbs a:hover{color:#1d1d1f}
.cc-hero{margin-top:18px;display:grid;gap:28px;align-items:center;padding:40px 22px 34px;border-radius:32px;border:1px solid #ececf0;background:linear-gradient(180deg,#fbfbfd,#fff)}
@media(min-width:640px){.cc-hero{padding:52px 44px 46px}}
@media(min-width:960px){.cc-hero{grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:36px;padding:56px}}
.cc-eyebrow{display:flex;align-items:center;gap:9px;margin:0 0 14px;font-size:13.5px;font-weight:650;color:#6e6e73}
.cc-mini{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;background:#1d1d1f;color:#fff}
.cc-h1{margin:0;font-size:clamp(34px,4.6vw,54px);line-height:1.04;letter-spacing:-.045em;font-weight:800}
.cc-lead{margin:18px 0 0;font-size:18px;line-height:1.6;color:#424245;max-width:620px}
.cc-a{color:#1d1d1f;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#c7c7cc}.cc-a:hover{text-decoration-color:#1d1d1f}
.cc-hero-btns,.cc-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.cc-btns{margin-top:18px}
.cc-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:999px;background:#1d1d1f;color:#fff;font:inherit;font-size:15px;font-weight:650;text-decoration:none;border:1px solid #1d1d1f;cursor:pointer;transition:transform .15s,background .15s}
.cc-btn:hover{transform:translateY(-1px);background:#000}
.cc-btn-ghost{background:#fff;color:#1d1d1f;border-color:#d2d2d7}.cc-btn-ghost:hover{background:#f5f5f7}
.cc-btn:focus-visible,.cc-org-card:focus-visible,.cc-past-row:focus-visible{outline:2px solid #1d1d1f;outline-offset:2px}
.cc-art{position:relative;height:300px;display:grid;place-items:center}
.cc-cal{width:230px;margin-right:56px;border-radius:30px;background:#fff;border:1px solid #ececf0;overflow:hidden;box-shadow:0 30px 60px -36px rgba(0,0,0,.45);transform:rotate(-4deg);text-align:center;padding-bottom:20px}
.cc-cal-top{display:flex;justify-content:space-between;padding:12px 18px;background:#e11d48;color:#fff;font-size:13px;font-weight:800;letter-spacing:.14em}
.cc-cal-d{font-size:96px;line-height:1;font-weight:800;letter-spacing:-.06em;margin-top:14px}
.cc-cal-t{font-size:14px;font-weight:700;margin:8px 16px 0;line-height:1.3}
.cc-cal-s{font-size:12.5px;color:#86868b;margin-top:4px}
.cc-toast{position:absolute;right:0;bottom:-6px;display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:18px;background:#fff;border:1px solid #ececf0;box-shadow:0 18px 36px -24px rgba(0,0,0,.4);color:#16a34a;animation:cc-pop .5s cubic-bezier(.2,.8,.2,1) .8s both}
.cc-toast b{display:block;font-size:13px;color:#1d1d1f}.cc-toast small{display:block;font-size:11.5px;color:#86868b}
@keyframes cc-pop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.cc-toast{animation:none}.cc-btn{transition:none}}
.cc-sec{margin-top:56px;scroll-margin-top:100px}
.cc-h2{margin:0 0 14px;font-size:clamp(24px,2.8vw,32px);line-height:1.12;letter-spacing:-.03em;font-weight:790}
.cc-p{margin:0 0 16px;font-size:17px;line-height:1.65;color:#424245}
.cc-list{list-style:none;margin:0;padding:0;display:grid;gap:16px}
.cc-card{display:grid;gap:18px;padding:22px;border-radius:28px;border:1px solid #ececf0;background:#fff;box-shadow:0 24px 48px -40px rgba(0,0,0,.35)}
@media(min-width:720px){.cc-card{grid-template-columns:120px minmax(0,1fr);padding:28px}}
.cc-date{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:16px 10px;border-radius:22px;background:#1d1d1f;color:#fff;height:max-content}
.cc-wd{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a1a1a6}
.cc-d{font-size:46px;line-height:1;font-weight:800;letter-spacing:-.05em}
.cc-m{font-size:13px;font-weight:650;color:#d2d2d7}
.cc-tags{display:flex;flex-wrap:wrap;gap:6px}
.cc-pill{font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;background:#f5f5f7;color:#424245}
.cc-pill-dark{background:#1d1d1f;color:#fff}.cc-pill-red{background:#ffe4e6;color:#be123c}.cc-pill-live{background:#dcfce7;color:#15803d}
.cc-title{margin:12px 0 2px;font-size:24px;line-height:1.2;letter-spacing:-.025em;font-weight:780}
.cc-title-a{color:inherit;text-decoration:none}.cc-title-a:hover{text-decoration:underline;text-underline-offset:4px}
.cc-by{margin:0;font-size:14px;color:#6e6e73}
.cc-facts{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px;font-size:15px;color:#424245}
.cc-facts li{display:flex;gap:10px;align-items:flex-start}.cc-facts svg{flex:none;margin-top:3px;color:#86868b}
.cc-facts b{color:#1d1d1f;font-weight:650}
.cc-cats{margin:14px 0 0;font-size:13.5px;line-height:1.6;color:#6e6e73}
.cc-note{display:flex;gap:12px;margin-top:18px;padding:16px 18px;border-radius:20px;background:#f5f5f7;color:#424245;font-size:15px;line-height:1.6}
.cc-note p{margin:0}.cc-note svg{flex:none;margin-top:2px;color:#6e6e73}
ul.cc-org{margin:0;padding:0;display:grid;gap:12px}
@media(min-width:720px){ul.cc-org{grid-template-columns:repeat(3,minmax(0,1fr))}}
.cc-org-card{position:relative;height:100%;display:flex;flex-direction:column;gap:6px;padding:20px;border-radius:22px;background:#f5f5f7;color:#1d1d1f;text-decoration:none;border:1px solid transparent;transition:transform .15s,background .15s}
.cc-org-card:hover{background:#fff;border-color:#ececf0;transform:translateY(-2px)}
.cc-ic{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:#1d1d1f;color:#fff;margin-bottom:6px}
.cc-org-t{font-size:17px;font-weight:750;letter-spacing:-.02em}.cc-org-d{font-size:14px;line-height:1.5;color:#424245}
.cc-go{position:absolute;right:16px;top:18px;color:#86868b}
.cc-past{list-style:none;margin:0;padding:0;border-top:1px solid #ececf0}
.cc-past-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:16px 4px;border-bottom:1px solid #ececf0;color:#1d1d1f;text-decoration:none}
.cc-past-row:hover .cc-past-t{text-decoration:underline;text-underline-offset:4px}
.cc-past-t{font-size:17px;font-weight:700}.cc-past-m{grid-column:1;font-size:14px;color:#6e6e73}
.cc-past-row svg{grid-row:1/3;grid-column:2;color:#86868b}
.cc-faq details{border-bottom:1px solid #ececf0;padding:4px 0}
.cc-faq summary{cursor:pointer;list-style:none;padding:14px 2px;font-size:17px;font-weight:700}
.cc-faq summary::-webkit-details-marker{display:none}
.cc-faq summary::after{content:'+';float:right;color:#86868b;font-weight:500}
.cc-faq details[open] summary::after{content:'−'}
.cc-faq details p{margin:0 2px 14px;font-size:16px;line-height:1.65;color:#424245}
.cc-more{margin-top:20px}
`;
