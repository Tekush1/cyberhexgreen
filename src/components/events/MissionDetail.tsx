import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Mail, QrCode, Trophy, Users, Youtube } from 'lucide-react';
import { MissionBanner } from '../sections/MissionBanner';
import { FollowCyberHx, ICONS } from './BoardingPass';
import { DiscordBand } from './DiscordBand';
import { FinaleTeaser } from './RegionsSection';
import { PostCard } from '../../features/blog/PostCard';
import type { PostCard as Card } from '../../features/blog/api';
import { events, type Event } from '../../data/events';
import { categoryByName, categoryPath } from '../../data/ctfCategories';

/* /events/beyond-the-earth while registration is open: white page, the astronaut banner as the hero,
   then how registration works, about, follow, write-ups and more CTFs. Scoped class names (not Tailwind),
   so the automatic light/dark theme leaves it as designed. */

/* Creator partners, by event. A confirmed creator goes in the list with a link for each platform they are on.
   `logo` = the picture or logo the creator sends us (not one taken from the web); without it the card shows
   their first letter. Free places show as open slots up to CREATOR_SLOTS. */
type Creator = { name: string; note: string; logo?: string; youtube?: string; instagram?: string; linkedin?: string };
const CREATORS: Record<string, Creator[]> = {
  'beyond-the-earth': [
    { name: 'saveitforparts', note: 'Gabe Emerson · satellites and radio on YouTube', youtube: 'https://www.youtube.com/@saveitforparts', instagram: 'https://www.instagram.com/saveitforparts' },
  ],
};
const CREATOR_SLOTS = 4;

const CreatorPartners = ({ e }: { e: Event }) => {
  const list = CREATORS[e.slug];
  if (!list) return null;
  const ask = `mailto:hello@cyberhx.com?subject=${encodeURIComponent(`Creator partner for ${e.title}`)}`;
  return (
    <section id="creators" aria-labelledby="creators-h" className="md-sec md-line">
      <div className="md-row">
        <div>
          <p className="md-eyebrow">Spreading the signal</p>
          <h2 id="creators-h" className="md-h2">Creator partners</h2>
          <p className="md-text md-lead">Creators taking the mission to their audience.</p>
        </div>
        <a href={ask} className="md-ghost">Become a creator partner</a>
      </div>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden><defs><linearGradient id="md-ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FEDA75" /><stop offset=".3" stopColor="#FA7E1E" /><stop offset=".55" stopColor="#D62976" /><stop offset=".8" stopColor="#962FBF" /><stop offset="1" stopColor="#4F5BD5" /></linearGradient></defs></svg>
      <ul className="md-creators">
        {list.map((c) => (
          <li key={c.name} className="md-creator">
            <span className="md-av">{c.logo ? <img src={c.logo} alt="" loading="lazy" /> : c.name.slice(0, 1).toUpperCase()}</span>
            <span className="md-cr-body">
              <b>{c.name}</b><small>{c.note}</small>
              <span className="md-soc">
                {c.youtube && <a href={c.youtube} target="_blank" rel="noopener noreferrer" className="yt" aria-label={`${c.name} on YouTube`}><Youtube size={21} aria-hidden /></a>}
                {c.instagram && <a href={c.instagram} target="_blank" rel="noopener noreferrer" className="ig" aria-label={`${c.name} on Instagram`}><svg viewBox="0 0 24 24" aria-hidden><path d={ICONS.ig} /></svg></a>}
                {c.linkedin && <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="li" aria-label={`${c.name} on LinkedIn`}><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={ICONS.li} /></svg></a>}
              </span>
            </span>
          </li>
        ))}
        {Array.from({ length: Math.max(0, CREATOR_SLOTS - list.length) }).map((_, i) => (
          <li key={`o${i}`} className="md-creator md-open"><span className="md-av">+</span><span><b>Open slot</b><small>Your channel here</small></span></li>
        ))}
      </ul>
    </section>
  );
};


export const MissionDetail = ({ e, writeups }: { e: Event; writeups: Card[] }) => {
  const reg = `/${e.slug}?registrationform`;
  const others = events.filter((x) => x.slug !== e.slug);
  const steps = [
    { Icon: Users, t: 'Register your team', d: 'Free, 1 to 4 players from any college or company. Each email can be in one team only.', to: reg, cta: 'Open the form' },
    { Icon: QrCode, t: 'Get your boarding pass', d: 'Every player gets a mission pass with a QR code that proves they are registered. Save it and post it.', to: `${reg}&find=1`, cta: 'View your pass' },
    { Icon: Trophy, t: 'Bring more teams', d: 'Your team gets its own referral link. Teams that join through it put you on the referral leaderboard.', to: `/${e.slug}/leaderboard`, cta: 'See the leaderboard' },
    { Icon: Mail, t: 'Get ready to play', d: 'The captain gets the start time and login details by email before the CTF, and can add or remove teammates.', to: `${reg}&find=1`, cta: 'Manage your team' },
  ];

  return (
    <article className="md">
      <style>{CSS}</style>
      <div className="md-wrap">
        <nav aria-label="Breadcrumb" className="md-crumbs">
          <Link to="/">Home</Link><ChevronRight size={13} aria-hidden />
          <Link to="/events">Events</Link><ChevronRight size={13} aria-hidden />
          <span>{e.title}</span>
        </nav>
      </div>

      <MissionBanner className="md-hero" asH1 secondary={{ to: `${reg}&find=1`, label: 'Already registered? View your team' }} />

      <div className="md-wrap md-dc"><DiscordBand /></div>

      <div className="md-wrap">
        <FinaleTeaser />

        <section aria-labelledby="how-h" className="md-sec">
          <p className="md-eyebrow">Mission briefing</p>
          <h2 id="how-h" className="md-h2">How registration works</h2>
          <ol className="md-steps">
            {steps.map(({ Icon, t, d, to, cta }, i) => (
              <li key={t}>
                <span className="md-step-top"><span className="md-ic"><Icon size={19} aria-hidden /></span><span className="md-num">0{i + 1}</span></span>
                <h3>{t}</h3>
                <p>{d}</p>
                <Link to={to}>{cta} <ArrowRight size={15} aria-hidden /></Link>
              </li>
            ))}
          </ol>
        </section>

        <div className="md-grid">
          <section aria-labelledby="about-h" className="md-card">
            <p className="md-eyebrow">About the mission</p>
            <h2 id="about-h" className="md-h3">{e.title}</h2>
            <p className="md-text">{e.description}</p>
            {!!e.highlights?.length && (
              <ul className="md-chips">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            )}
            <p className="md-label">Categories</p>
            {/* Categories with an icon are the Beyond the Earth ones (src/data/ctfCategoryList.ts); those with a page link to it. */}
            <ul className="md-tags md-cats">
              {e.tags.map((t) => {
                const c = categoryByName(t);
                const label = <>{c && <c.Icon size={15} aria-hidden />}{t}</>;
                return <li key={t} className={c?.page ? 'md-cat-link' : undefined}>{c?.page ? <Link to={categoryPath(c.slug)}>{label}<ArrowUpRight size={13} aria-hidden /></Link> : label}</li>;
              })}
            </ul>
            {e.tags.some((t) => categoryByName(t)?.page) && (
              <p className="md-newbie">New to CTFs? <Link to="/what-is-a-ctf">Read what a CTF is<ArrowUpRight size={13} aria-hidden /></Link></p>
            )}
          </section>
          <aside className="md-side">
            <FollowCyberHx title="Follow CyberHx" sub="Start times, hints and results are posted here first." />
            <div className="md-card md-links">
              <p className="md-label" style={{ marginTop: 0 }}>Links</p>
              <Link to={`/${e.slug}/leaderboard`}><Trophy size={16} aria-hidden />Referral leaderboard<ArrowRight size={15} aria-hidden /></Link>
              {e.social?.instagram && <a href={e.social.instagram} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={16} aria-hidden />Event Instagram<ArrowRight size={15} aria-hidden /></a>}
              <Link to="/host-your-ctf"><ArrowUpRight size={16} aria-hidden />Host a CTF like this<ArrowRight size={15} aria-hidden /></Link>
            </div>
          </aside>
        </div>

        <CreatorPartners e={e} />

        {!!e.faq?.length && (
          <section aria-labelledby="faq-h" className="md-sec">
            <p className="md-eyebrow">Questions</p>
            <h2 id="faq-h" className="md-h2">Frequently asked</h2>
            <div className="md-faq">
              {e.faq.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}<span aria-hidden>+</span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="writeups-h" className="md-sec md-line">
          <div className="md-row">
            <div>
              <h2 id="writeups-h" className="md-h3">Write-ups</h2>
              <p className="md-text" style={{ margin: '4px 0 0' }}>{writeups.length ? 'How players solved the challenges, from the CyberHx blog.' : 'After the CTF, players can share how they solved each challenge. They will show up here.'}</p>
            </div>
            <Link to={`/blog/write?event=${e.slug}`} className="md-ghost">Write a write-up</Link>
          </div>
          {writeups.length > 0 && <div className="md-posts">{writeups.map((p) => <PostCard key={p.id} post={p} />)}</div>}
        </section>

        <section aria-labelledby="more-h" className="md-sec md-line">
          <div className="md-row">
            <h2 id="more-h" className="md-h3">More CTFs by CyberHx</h2>
            <Link to="/events" className="md-back"><ArrowLeft size={15} aria-hidden />All events</Link>
          </div>
          <ul className="md-more">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/events/${o.slug}`}>
                  <img src={o.image} alt="" loading="lazy" />
                  <span><b>{o.title}</b><small>{o.date}</small></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
};

const CSS = `
.md{background:#fff;color:#1d1d1f;padding:96px 0 90px;font-family:Inter,'Archivo',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.md *{box-sizing:border-box}
.md-wrap{max-width:1240px;margin:0 auto;padding:0 16px}
.md-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:13.5px;color:#86868b;padding:8px 4px 0}
.md-crumbs a{color:#6e6e73;text-decoration:none}.md-crumbs a:hover{color:#1d1d1f}.md-crumbs span{color:#1d1d1f}
.md .md-hero{padding:16px 16px 0}
.md-cats li{display:inline-flex;align-items:center;gap:7px}.md-cats svg{flex:none;color:#e11d48}
.md-cats .md-cat-link{padding:0;border-color:#ffd5dc;background:#fff5f6}
.md-cat-link a{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;color:#1d1d1f;text-decoration:none;font-weight:600}
.md-cat-link a:hover{text-decoration:underline;text-underline-offset:3px}.md-cat-link a svg:last-child{color:#86868b}
.md-newbie{margin:14px 0 0;font-size:14px;color:#6e6e73}.md-newbie a{display:inline-flex;align-items:center;gap:4px;margin-left:4px;color:#1d1d1f;font-weight:650;text-decoration:underline;text-decoration-color:#d2d2d7;text-underline-offset:3px}.md-newbie a:hover{text-decoration-color:#1d1d1f}.md-newbie svg{color:#86868b}
.md-dc{margin-top:24px}
.md-sec{margin-top:64px}
.md-line{border-top:1px solid #ececf0;padding-top:40px}
.md-eyebrow{margin:0;font-size:12.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#86868b}
.md-h2{margin:8px 0 0;font-size:clamp(30px,4vw,44px);line-height:1.02;letter-spacing:-.04em;font-weight:800}
.md-h3{margin:6px 0 0;font-size:26px;letter-spacing:-.03em;font-weight:780}
.md-steps{list-style:none;padding:0;margin:26px 0 0;display:grid;gap:14px}
@media(min-width:640px){.md-steps{grid-template-columns:1fr 1fr}}@media(min-width:1024px){.md-steps{grid-template-columns:repeat(4,1fr)}}
.md-steps li{display:flex;flex-direction:column;padding:22px;border-radius:24px;background:#fff;border:1px solid #ececf0;box-shadow:0 1px 2px rgba(0,0,0,.04),0 24px 48px -32px rgba(0,0,0,.2);transition:transform .15s}
.md-steps li:hover{transform:translateY(-2px)}
.md-step-top{display:flex;justify-content:space-between;align-items:center}
.md-ic{width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:#111317;color:#fff}
.md-num{font-size:28px;font-weight:800;letter-spacing:-.04em;color:#e5e5ea}
.md-steps h3{margin:18px 0 0;font-size:17.5px;font-weight:720;letter-spacing:-.01em}
.md-steps p{margin:8px 0 0;flex:1;font-size:14.5px;line-height:1.6;color:#6e6e73}
.md-steps a{margin-top:16px;display:inline-flex;align-items:center;gap:6px;font-size:14.5px;font-weight:650;color:#1d1d1f;text-decoration:none}
.md-steps a:hover{text-decoration:underline;text-underline-offset:4px}
.md-grid{margin-top:20px;display:grid;gap:16px}@media(min-width:960px){.md-grid{grid-template-columns:1.5fr 1fr}}
.md-card{background:#fff;border:1px solid #ececf0;border-radius:24px;padding:26px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 24px 48px -32px rgba(0,0,0,.18)}
.md-text{margin:14px 0 0;font-size:15.5px;line-height:1.7;color:#3a3a3c}
.md-chips{list-style:none;padding:0;margin:18px 0 0;display:flex;flex-wrap:wrap;gap:8px}
.md-chips li{padding:8px 13px;border-radius:999px;background:#f5f5f7;font-size:13.5px;font-weight:600}
.md-label{margin:22px 0 8px;font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#86868b}
.md-tags{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px}
.md-tags li{padding:5px 10px;border-radius:8px;border:1px solid #ececf0;font-size:13px;color:#3a3a3c}
.md-side{display:flex;flex-direction:column;gap:16px}
.md-side .fx{border-radius:24px;padding:22px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 24px 48px -32px rgba(0,0,0,.18)}
.md-side .fx-row{grid-template-columns:1fr}
.md-links{display:flex;flex-direction:column;gap:4px}
.md-links a{display:flex;align-items:center;gap:10px;padding:12px 12px;border-radius:14px;color:#1d1d1f;text-decoration:none;font-weight:600;font-size:15px}
.md-links a:hover{background:#f5f5f7}.md-links a svg:last-child{margin-left:auto;color:#86868b}
.md-faq{margin-top:22px;display:grid;gap:10px}@media(min-width:960px){.md-faq{grid-template-columns:1fr 1fr;align-items:start}}
.md-faq details{border:1px solid #ececf0;border-radius:18px;background:#fff;padding:0 20px}
.md-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:14px;padding:18px 0;font-size:16px;font-weight:680}
.md-faq summary::-webkit-details-marker{display:none}
.md-faq summary span{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#f5f5f7;font-size:18px;transition:transform .2s}
.md-faq details[open] summary span{transform:rotate(45deg)}
.md-faq details p{margin:0 0 18px;font-size:15px;line-height:1.65;color:#3a3a3c}
.md-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px}
.md-ghost{display:inline-flex;align-items:center;height:46px;padding:0 18px;border-radius:14px;border:1px solid #d2d2d7;color:#1d1d1f;font-weight:650;font-size:14.5px;text-decoration:none}
.md-ghost:hover{background:#f5f5f7}
.md-lead{max-width:520px;margin-top:10px}
.md-creators{list-style:none;padding:0;margin:26px 0 0;display:grid;gap:12px}
@media(min-width:640px){.md-creators{grid-template-columns:1fr 1fr}}@media(min-width:1024px){.md-creators{grid-template-columns:repeat(4,1fr)}}
.md-creator{display:flex;align-items:flex-start;gap:14px;padding:16px;border-radius:20px;background:#fff;border:1px solid #ececf0;box-shadow:0 1px 2px rgba(0,0,0,.04),0 20px 40px -32px rgba(0,0,0,.2)}
.md-creator b{display:block;font-size:15.5px;font-weight:700;color:#1d1d1f;overflow-wrap:anywhere}.md-creator small{display:block;margin-top:2px;font-size:13px;line-height:1.4;color:#86868b;font-weight:500}
.md-av{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#111317;color:#fff;font-weight:800;font-size:20px;overflow:hidden}
.md-av img{width:100%;height:100%;object-fit:cover}
.md-cr-body{min-width:0}
.md-soc{display:flex;gap:6px;margin-top:10px}
.md-soc a{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:#f5f5f7;transition:background .15s,transform .12s}
.md-soc a:hover{background:#ececf0;transform:translateY(-1px)}
.md-soc svg{width:20px;height:20px}
.md-soc .ig path{fill:url(#md-ig)}.md-soc .li{color:#0A66C2}.md-soc .yt{color:#FF0000}
.md-creator.md-open{background:#fafafc;border:1.5px dashed #d2d2d7;box-shadow:none;align-items:center}.md-creator.md-open .md-av{background:#ececf0;color:#a1a1a6}.md-creator.md-open b{color:#86868b}
.md-back{display:inline-flex;align-items:center;gap:6px;color:#1d1d1f;font-weight:650;font-size:14.5px;text-decoration:none}
.md-posts{margin-top:22px;display:grid;gap:18px}@media(min-width:640px){.md-posts{grid-template-columns:1fr 1fr}}@media(min-width:1024px){.md-posts{grid-template-columns:repeat(3,1fr)}}
.md-more{list-style:none;padding:0;margin:22px 0 0;display:grid;gap:14px}@media(min-width:640px){.md-more{grid-template-columns:repeat(2,1fr)}}@media(min-width:1024px){.md-more{grid-template-columns:repeat(4,1fr)}}
.md-more a{display:block;overflow:hidden;border-radius:20px;border:1px solid #ececf0;background:#fff;color:#1d1d1f;text-decoration:none;transition:transform .15s,box-shadow .2s}
.md-more a:hover{transform:translateY(-2px);box-shadow:0 20px 40px -26px rgba(0,0,0,.3)}
.md-more img{display:block;width:100%;aspect-ratio:969/431;object-fit:cover}
.md-more span{display:flex;flex-direction:column;gap:2px;padding:14px 16px}.md-more b{font-size:15.5px}.md-more small{font-size:13px;color:#86868b}
`;
