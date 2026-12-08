import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../features/seo/Seo';
import { plans, builderPricing as P, builderCategories, booking } from '../data/hosting';
import { CTF_GUIDES } from '../data/ctfGuideList';

/* Two guide pages for organisers, written to be read (and found in search):
     /how-to-organize-a-ctf   the full step-by-step guide
     /low-cost-ctf            what a CTF costs and how to run one on a small budget
   Plain text, no interactivity, so the prerendered HTML carries everything. Prices come from data/hosting.ts. */

export const SITE = 'https://cyberhx.com';
const HOW = '/how-to-organize-a-ctf';
const LOW = '/low-cost-ctf';

export const beginner = plans.find((p) => p.id === 'beginner')!;
export const pro = plans.find((p) => p.id === 'pro')!;
export const players = P.hosting.players.toLocaleString('en-US');
export const cheapest = Math.min(...builderCategories.flatMap((c) => c.tiers.map((t) => t.usd)));
export const tierUsd = (cat: string, tier: string) => builderCategories.find((c) => c.id === cat)!.tiers.find((t) => t.tier === tier)!.usd;

type Faq = { q: string; a: string };
export const faqLd = (faq: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});
export const crumbLd = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'CyberHx', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Host your CTF', item: `${SITE}/host-your-ctf` },
    { '@type': 'ListItem', position: 3, name, item: SITE + path },
  ],
});
export const articleLd = (headline: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  mainEntityOfPage: SITE + path,
  author: { '@type': 'Organization', name: 'CyberHx', url: SITE },
  publisher: { '@type': 'Organization', name: 'CyberHx', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/cyberhx-logo.png` } },
  datePublished: '2026-12-09',
  dateModified: '2026-12-09',
});

/* ───────── shared layout ───────── */

export function Hero({ kicker, title, lead, children }: { kicker: string; title: ReactNode; lead: string; children?: ReactNode }) {
  return (
    <section className="border-b border-white/[0.06] pb-14 pt-28 sm:pb-20 sm:pt-36">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-[14px] text-white/45">
          <Link to="/" className="hover:text-white">CyberHx</Link> <span aria-hidden="true">/</span>{' '}
          <Link to="/host-your-ctf" className="hover:text-white">Host your CTF</Link> <span aria-hidden="true">/</span> <span className="text-white/70">{kicker}</span>
        </nav>
        <h1 className="font-display mt-6 text-4xl leading-[1.05] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/65 sm:text-xl sm:leading-9">{lead}</p>
        {children}
      </div>
    </section>
  );
}

export function Block({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-4xl scroll-mt-24 px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
      <div className="mt-6 space-y-5 text-[17px] leading-8 text-white/65">{children}</div>
    </section>
  );
}

export const Bullets = ({ items }: { items: ReactNode[] }) => (
  <ul className="space-y-2.5">
    {items.map((x, i) => (
      <li key={i} className="flex gap-3"><span className="mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" /><span>{x}</span></li>
    ))}
  </ul>
);

export function FaqList({ title, faq }: { title: string; faq: Faq[] }) {
  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
      <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {faq.map((x) => (
          <details key={x.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-white [&::-webkit-details-marker]:hidden">
              <h3 className="text-[17px] font-semibold">{x.q}</h3>
              <span className="text-xl text-lime transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 leading-8 text-white/60">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Cta({ title, text, primary, secondary }: { title: string; text: string; primary: { label: string; to: string }; secondary: { label: string; to: string } }) {
  return (
    <section className="mx-auto max-w-4xl px-5 pb-28 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#0c1324] to-[#080d1a] p-7 sm:p-10">
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/60">{text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to={primary.to} className="btn btn-lime">{primary.label} <ArrowRight size={17} /></Link>
          <Link to={secondary.to} className="text-[15px] font-semibold text-white/75 underline underline-offset-4 hover:text-white">{secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}

/** Links to the other organiser guides, shown at the end of every guide. */
export function MoreGuides({ current }: { current: string }) {
  return (
    <section className="mx-auto max-w-4xl px-5 pb-12 sm:px-6 lg:px-8">
      <h2 className="font-display text-2xl sm:text-3xl">More guides for organisers</h2>
      <ul className="mt-6 grid gap-x-8 gap-y-3 text-[16px] sm:grid-cols-2">
        {CTF_GUIDES.filter((g) => g.path !== current).map((g) => (
          <li key={g.path}><Link to={g.path} className="text-lime underline underline-offset-4">{g.label}</Link><span className="block text-[14px] leading-6 text-white/50">{g.blurb}</span></li>
        ))}
      </ul>
    </section>
  );
}

export const A = ({ to, children }: { to: string; children: ReactNode }) => <Link to={to} className="text-lime underline underline-offset-4">{children}</Link>;

/* ───────── /how-to-organize-a-ctf ───────── */

const STEPS: { title: string; short: string; body: ReactNode }[] = [
  {
    title: 'Decide the goal and the audience',
    short: 'Write down who the CTF is for and what a good result looks like.',
    body: (
      <>
        <p>Every later choice depends on this. A CTF for first-year students, a hiring CTF for a company and an open international CTF need different challenges, different lengths and different rules.</p>
        <Bullets items={[
          <><b className="text-white">Beginners or a campus fest:</b> mostly easy and medium challenges, hints allowed, 6 to 8 hours.</>,
          <><b className="text-white">Hiring or internal team:</b> challenges close to the real job, individual play, write-ups required.</>,
          <><b className="text-white">Open or international:</b> a wide difficulty range, 12 to 48 hours so every time zone can play, strict rules on flag sharing.</>,
        ]} />
        <p>Decide one number you will judge the event by, such as teams that solved at least three challenges. It keeps the difficulty honest.</p>
        <p>If nobody on your team has played a CTF, play two or three before you organise one. You will see what a good event feels like from the player's side, and which mistakes annoy people.</p>
      </>
    ),
  },
  {
    title: 'Pick the format',
    short: 'Choose Jeopardy, Attack-Defense or a Boot2Root style event.',
    body: (
      <>
        <Bullets items={[
          <><b className="text-white">Jeopardy:</b> a board of independent challenges by category (web, crypto, forensics, OSINT, reverse, pwn). The easiest format to run and the right choice for a first CTF.</>,
          <><b className="text-white">Attack-Defense:</b> every team defends its own services and attacks the others. Exciting, but it needs much more infrastructure and experienced players.</>,
          <><b className="text-white">Boot2Root or chained:</b> full machines or a story where one flag unlocks the next. Good as a part of a Jeopardy event.</>,
        ]} />
        <p>Also decide between team and solo play, and one round or a qualifier followed by a final. Teams of two to four work well for most events.</p>
        <p><b className="text-white">Online or on-site?</b> Online is cheaper, reaches more people and is the better choice for a first event. On-site gives more energy and makes cheating harder, but adds a venue, network, power and food to your list. Many organisers run an online qualifier and bring only the top teams to an on-site final.</p>
      </>
    ),
  },
  {
    title: 'Set the date, the length and the team',
    short: 'Fix the schedule early and give every job an owner.',
    body: (
      <>
        <p>Check exam calendars, holidays and other CTFs on the same weekend. Announce the date at least three to four weeks ahead. Publish the start and end time in UTC as well as local time.</p>
        <p><b className="text-white">How long?</b> 6 to 8 hours suits a campus or beginner event. Open online CTFs usually run 24 or 48 hours over a weekend so every time zone gets a fair share. Longer than two days is rarely worth it: you run out of good challenges, or players run out of energy.</p>
        <p>Even a small CTF needs these roles, though one person can hold two:</p>
        <Bullets items={[
          'Event lead: decisions, schedule, sponsors and the final word on disputes.',
          'Challenge authors: write and test the challenges.',
          'Infrastructure: the platform, the challenge servers and monitoring.',
          'Support: answers players during the event on Discord or a ticket channel.',
          'Promotion and registrations: posters, social posts, emails and the participant list.',
        ]} />
      </>
    ),
  },
  {
    title: 'Choose the platform',
    short: 'Self-host an open-source scoreboard or use a managed CTF platform.',
    body: (
      <>
        <p>The platform handles registration, teams, the challenge board, flag submission and the scoreboard. You have two routes.</p>
        <Bullets items={[
          <><b className="text-white">Self-hosted:</b> an open-source scoreboard such as CTFd on your own server. The software is free, and you control everything. You also own the setup, the security, the scaling and the 3 a.m. restart.</>,
          <><b className="text-white">Managed:</b> a provider runs the platform and stays online with you during the event. You pay a fee and spend your time on challenges and players.</>,
        ]} />
        <p>Whichever you pick, confirm it supports dynamic scoring, team size limits, a scoreboard freeze, rate limiting on flag submission and an export of the results. Our comparison of <A to="/blog/best-ctf-hosting-platforms">CTF hosting platforms</A> goes through the options.</p>
      </>
    ),
  },
  {
    title: 'Build and test the challenges',
    short: 'Plan a difficulty curve, write the challenges and have someone else solve each one.',
    body: (
      <>
        <p>Challenges decide whether people enjoy the event. A common mix for an 8-hour beginner-friendly CTF is 20 to 30 challenges, about half easy, a third medium and the rest hard.</p>
        <Bullets items={[
          'Start with one "sanity check" challenge so every team gets a first flag.',
          'Use one flag format for the whole event, for example CTF{...}, and state it in the rules.',
          'Make each challenge teach or test one clear idea. Guessing is not a skill.',
          'Have a person who did not write the challenge solve it from scratch, and time them.',
          'Write the official solution for every challenge before the event. You will need it for support and for the write-ups.',
          'Use dynamic scoring, where points drop as more teams solve a challenge, so you do not have to guess the difficulty in advance.',
          'Make flags long and random enough that nobody can guess or brute-force them.',
          'Spread the difficulty inside every category, so a beginner and an expert both find something in web, crypto and forensics.',
        ]} />
        <p><b className="text-white">Hints.</b> Decide the policy before the event. For beginners, prepare one or two hints per challenge and release them to everyone at the same time when the solve count stays low. Never give a hint to one team in private.</p>
        <p><b className="text-white">AI tools.</b> Assume players will paste your challenge into an AI assistant. Test each challenge that way yourself. If it falls in one prompt, add a step that needs real interaction with a live service, several stages, or reasoning about your own custom code. CyberHx challenges are built this way, so AI tools cannot solve them for the player: see <A to="/ai-proof-ctf-challenges">CTF challenges AI cannot solve</A>.</p>
        <p>Never reuse a public challenge without changing it. Its solution is one search away.</p>
      </>
    ),
  },
  {
    title: 'Prepare the infrastructure',
    short: 'Isolate challenge servers, plan capacity and take backups.',
    body: (
      <>
        <p>Players will attack whatever you put online, so keep the scoreboard and the challenges on separate machines. A broken challenge must never take the scoreboard down with it.</p>
        <Bullets items={[
          'Run each service in a container with limited CPU, memory and network access.',
          'Give teams their own instance for challenges that one team could break for everyone.',
          'Load-test the scoreboard with more users than you expect. Most outages happen in the first ten minutes.',
          'Put rate limits on logins and flag submissions.',
          'Back up the database before the start and at intervals during the event.',
          'Keep a simple way to restart any challenge, and monitor that each one is still solvable.',
        ]} />
      </>
    ),
  },
  {
    title: 'Write the rules and plan against cheating',
    short: 'Publish short, clear rules and decide how you will detect flag sharing.',
    body: (
      <>
        <p>Keep the rules to one page: who can play, team size, flag format, what is forbidden (attacking the platform, sharing flags, denial of service), how ties are broken and how winners are verified.</p>
        <Bullets items={[
          'Dynamic flags give every team a different flag for the same challenge, so a shared flag identifies who shared it.',
          'Ask the top teams for write-ups before you confirm the results.',
          'Watch for two accounts submitting the same flags seconds apart from one address.',
          'Say in advance whether AI tools are allowed. Either answer is fine, as long as it is stated.',
        ]} />
        <p>Copy our <A to="/ctf-rules-template">CTF rules template</A>, and see <A to="/ctf-anti-cheat">how to stop cheating in a CTF</A> for the full list of measures.</p>
      </>
    ),
  },
  {
    title: 'Open registrations and promote the event',
    short: 'Make one registration page and tell people where they already are.',
    body: (
      <>
        <p>One page should answer everything: date and time in UTC, format, team size, who can play, prizes and how to register. Then promote it:</p>
        <Bullets items={[
          'List an open event on CTFtime, where competitive teams look for CTFs.',
          'Post in college clubs, Discord servers, LinkedIn and local security groups.',
          'Ask teachers, club leads and past participants to share it.',
          'Send a reminder a week before, a day before and an hour before the start.',
        ]} />
        <p><b className="text-white">Listing on CTFtime.</b> Create an account, add your CTF as an event with its dates, format and link, and add a new edition each year. Do it a few weeks ahead so teams can plan, and keep the listed times exact.</p>
        <p><b className="text-white">Discord.</b> Open a server before the event. It becomes your support desk on the day. Four channels are enough to start: rules, announcements, a general chat, and a ticket or support channel where a team can talk to organisers in private. A "first blood" channel that announces the first solve of each challenge adds a lot of energy.</p>
      </>
    ),
  },
  {
    title: 'Run the event day',
    short: 'Do a dry run, stay online and communicate every change.',
    body: (
      <>
        <Bullets items={[
          'Do a full dry run the day before with a test team: register, solve a challenge, check the scoreboard.',
          'Keep at least two organisers online for the whole event.',
          'Answer support questions in public channels when you can, so every team gets the same information.',
          'Announce any fixed or removed challenge to everyone at once.',
          'Watch the wrong submissions. If many teams send the same wrong flag, the challenge is unclear and needs a note or a hint.',
          'Freeze the scoreboard in the last hour to keep the ending tense.',
          'Take a final backup the moment the event ends.',
        ]} />
      </>
    ),
  },
  {
    title: 'Close it properly',
    short: 'Verify winners, send certificates, publish write-ups and collect feedback.',
    body: (
      <>
        <p>The days after the CTF decide whether people come back next year.</p>
        <Bullets items={[
          'Verify the top teams, then announce results within a few days.',
          'Send certificates to every participant, not only the winners.',
          'Publish the official write-ups, and share the best ones written by players.',
          'Send prizes when you said you would.',
          'Share simple numbers: teams, solves per challenge, the hardest and the most-solved challenge. Sponsors and departments ask for them.',
          'Ask for feedback with a short form, and write down what you would change.',
        ]} />
      </>
    ),
  },
];

const TIMELINE: [string, string][] = [
  ['8 weeks before', 'Goal, audience, format and date decided. Team roles assigned. Platform chosen.'],
  ['6 weeks before', 'Challenge list planned by category and difficulty. Authors start writing. Sponsors and prizes approached.'],
  ['4 weeks before', 'Registration page live. First announcement. Event listed on CTFtime if it is open.'],
  ['2 weeks before', 'All challenges written. Testing by people who did not write them. Rules published.'],
  ['1 week before', 'Infrastructure deployed and load-tested. Discord open. Reminder sent.'],
  ['1 day before', 'Full dry run. Backups checked. Support shifts agreed.'],
  ['Event day', 'Start on time, stay online, announce every change, freeze the scoreboard near the end.'],
  ['Week after', 'Results verified and announced, certificates and prizes sent, write-ups published, feedback collected.'],
];

const MISTAKES: string[] = [
  'Too many hard challenges. If most teams solve nothing in the first hour, they leave.',
  'Challenges nobody tested. An unsolvable or broken challenge costs more trust than a missing one.',
  'The scoreboard and the challenges on one server.',
  'No support channel, or organisers who go to sleep during the event.',
  'Announcing the date one week before.',
  'Rules that do not say what happens when someone shares flags.',
  'Results and certificates that arrive a month late.',
];

const HOW_FAQ: Faq[] = [
  { q: 'How long does it take to organize a CTF?', a: 'Plan for six to eight weeks if you write your own challenges and run your own platform. With a managed platform and ready-made challenges it can be done in one to two weeks. CyberHx needs 3 days for hosting only, 7 days for a ready-made challenge pack and 14 days for custom challenges.' },
  { q: 'How many challenges does a CTF need?', a: 'For an 8-hour beginner-friendly event, 20 to 30 challenges across four or five categories is enough. A 24 to 48-hour open CTF usually has 30 to 50. Fewer well-tested challenges beat a long list of broken ones.' },
  { q: 'Which CTF format is best for a first event?', a: 'Jeopardy. Each challenge is independent, so one broken challenge does not stop the event, and beginners can pick the categories they know. Attack-Defense is better left for a later edition.' },
  { q: 'How many people do I need to run a CTF?', a: 'A small campus CTF can be run by three to five people: an event lead, one or two challenge authors, one person for infrastructure and one for support and promotion. Larger open events need more authors and round-the-clock support.' },
  { q: 'What is the best platform to host a CTF?', a: 'It depends on your team. An open-source scoreboard such as CTFd is free and flexible if someone on your team can run and secure servers. A managed platform costs a fee and removes the infrastructure work. Check for dynamic scoring, scoreboard freeze, rate limits and result export either way.' },
  { q: 'Do I need to be an expert hacker to organize a CTF?', a: 'No. The organiser needs to plan, communicate and keep the event fair. You do need people who can write and test challenges and someone who can run the platform, either on your team or through a provider. Playing a few CTFs first helps more than anything else.' },
  { q: 'How long should a CTF last?', a: 'Six to eight hours for a campus or beginner event. Open online CTFs usually run 24 or 48 hours over a weekend so that all time zones can play. More than two days is rarely worth it.' },
  { q: 'Should a CTF be online or offline?', a: 'Online is cheaper, easier and reaches more players, so it is the better choice for a first event. On-site events have more atmosphere and are harder to cheat in, but need a venue and a reliable network. A common mix is an online qualifier and an on-site final for the top teams.' },
  { q: 'How do I get sponsors for a CTF?', a: 'Start six to eight weeks ahead, look at who sponsored similar events, and ask for vouchers, licences, cloud credits or merchandise before asking for cash. Send a one-page proposal that says who plays and what the sponsor gets, and report the results afterwards.' },
  { q: 'How do I list my CTF on CTFtime?', a: 'Create a CTFtime account, add your CTF as an event with its dates, format and website, and add a new edition for each year. List it a few weeks before the start so teams can plan.' },
  { q: 'Should we give hints during a CTF?', a: 'For beginner events, yes. Prepare hints in advance and release each one to every team at the same time when few teams have solved the challenge. Never give a private hint to one team.' },
  { q: 'How do I make CTF challenges that AI cannot solve instantly?', a: 'Test every challenge with an AI assistant before the event. Challenges that need interaction with a live service, several chained steps or reasoning about custom code hold up better than a single file with a well-known trick. Also state in the rules whether AI tools are allowed.' },
  { q: 'What prizes should a CTF have?', a: 'Most CTFs reward the top three teams, and some add a prize for the best write-up. Vouchers, licences, merchandise and certificates are common. Prizes are optional: recognition and a good event matter more to most players.' },
  { q: 'How do I stop cheating in a CTF?', a: 'Publish clear rules, use dynamic flags so every team has a different flag for the same challenge, rate-limit submissions, and ask the top teams for write-ups before confirming results.' },
  { q: 'How much does it cost to organize a CTF?', a: `The main costs are the platform and servers, the challenges, prizes and promotion. A small event can be run for very little if your team builds everything. With CyberHx, hosting starts at $${P.hosting.usd} for an ${P.hosting.hours}-hour round with up to ${players} players, and a complete package with ${beginner.features[1].toLowerCase()} is $${beginner.usd}.` },
  { q: 'Can CyberHx organize the whole CTF for us?', a: `Yes. We host the platform, supply or custom-build the challenges, stay online during the event and send the results. Packages start at $${beginner.usd}, and you can also build your own event challenge by challenge.` },
];

export function HowToOrganizeCtfPage() {
  const title = 'How to Organize a CTF: Step-by-Step Guide | CyberHx';
  const description = 'How to organize a Capture The Flag competition: choose the format, pick a platform, build and test challenges, set rules, promote, run the event day and close it. With a timeline and checklist.';
  const howToLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to organize a CTF (Capture The Flag) competition',
    description,
    totalTime: 'P8W',
    step: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.short, url: `${SITE}${HOW}#step-${i + 1}` })),
  };
  return (
    <div className="min-h-screen bg-ink text-white">
      <Seo
        title={title}
        description={description}
        path={HOW}
        type="article"
        keywords="how to organize a ctf, how to organise a ctf, how to host a ctf, how to run a ctf competition, ctf event planning, capture the flag event guide, ctf checklist"
        jsonLd={[articleLd('How to organize a CTF: a step-by-step guide', description, HOW), howToLd, faqLd(HOW_FAQ), crumbLd('How to organize a CTF', HOW)]}
      />
      <Hero
        kicker="How to organize a CTF"
        title={<>How to organize a CTF, <span className="text-white/45">step by step.</span></>}
        lead="A Capture The Flag competition is one of the best ways to teach, test and find security talent. This guide covers everything an organiser has to do, from the first decision to the certificates, in the order you will do it. It is written by the CyberHx team, who run CTFs for universities, companies and an international community."
      >
        <ol className="mt-10 grid gap-x-8 gap-y-2 text-[15px] text-white/60 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title}><a href={`#step-${i + 1}`} className="hover:text-lime"><span className="tabular-nums text-white/35">{String(i + 1).padStart(2, '0')}</span> {s.title}</a></li>
          ))}
        </ol>
      </Hero>

      <Block title="What is a CTF, in one paragraph">
        <p>In a Capture The Flag competition, players solve security challenges to find a hidden piece of text called a flag. Submitting a flag earns points, and the scoreboard ranks the teams. Challenges cover areas such as web security, cryptography, forensics, reverse engineering, OSINT and binary exploitation. Organising one means preparing those challenges, a platform to run them on, and a fair event around them.</p>
      </Block>

      {STEPS.map((s, i) => (
        <section key={s.title} id={`step-${i + 1}`} className="mx-auto max-w-4xl scroll-mt-24 border-t border-white/[0.06] px-5 py-12 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-[14px] text-white/45">Step {i + 1} of {STEPS.length}</p>
          <h2 className="font-display mt-2 text-3xl leading-tight sm:text-4xl">{s.title}</h2>
          <div className="mt-6 space-y-5 text-[17px] leading-8 text-white/65">{s.body}</div>
        </section>
      ))}

      <Block id="sponsors" title="How to get sponsors and prizes">
        <p>Prizes are not required, but most CTFs reward the top three teams, and some also reward the best write-up. A first event rarely gets cash sponsors, so ask for things companies can give easily.</p>
        <Bullets items={[
          'Look at who sponsored similar CTFs last year. Those companies already understand what a CTF is.',
          'Ask for products before money: course vouchers, exam vouchers, software licences, books, cloud credits and merchandise.',
          'Start six to eight weeks ahead. Companies take time to reply and approve.',
          'Send a one-page proposal: who plays, how many you expect, the date, and exactly what the sponsor gets (logo on the site and scoreboard, a mention in emails and posts, a sponsored challenge).',
          'Offer something measurable afterwards, such as the number of teams and countries, and send it without being asked.',
          'Give prizes only after you have verified the winners.',
        ]} />
        <p>No sponsor? Certificates, a public hall of fame and a write-up feature cost nothing and still matter to players.</p>
      </Block>

      <div className="border-y border-white/[0.06] bg-[#070b15]">
        <Block id="timeline" title="A planning timeline you can copy">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-[16px]">
              <thead><tr className="border-b border-white/[0.12] text-white/45"><th className="py-3 pr-6 font-medium">When</th><th className="py-3 font-medium">What should be done</th></tr></thead>
              <tbody>
                {TIMELINE.map(([w, t]) => (
                  <tr key={w} className="border-b border-white/[0.06] align-top"><th scope="row" className="whitespace-nowrap py-3.5 pr-6 font-semibold text-white">{w}</th><td className="py-3.5 text-white/65">{t}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Short on time? With a managed platform and ready-made challenges, the same plan fits into one or two weeks.</p>
        </Block>
      </div>

      <Block id="mistakes" title="Mistakes that ruin a first CTF">
        <Bullets items={MISTAKES} />
      </Block>

      <Block id="budget" title="What it costs">
        <p>The software can be free, so the real costs are servers, challenge writing time, prizes and promotion. Many first events spend more than they need to. Our guide to <A to={LOW}>running a low-cost CTF</A> breaks down every cost and shows where to save.</p>
      </Block>

      <FaqList title="Questions organisers ask" faq={HOW_FAQ} />
      <MoreGuides current={HOW} />

      <Cta
        title="Want the hard parts handled?"
        text={`CyberHx hosts the platform, builds the challenges and stays online with you during the event. Hosting starts at $${P.hosting.usd} per ${P.hosting.hours}-hour round and complete packages at $${beginner.usd}.`}
        primary={{ label: 'Host your CTF with CyberHx', to: '/host-your-ctf' }}
        secondary={{ label: 'See how to keep the cost low', to: LOW }}
      />
    </div>
  );
}

/* ───────── /low-cost-ctf ───────── */

const extraHours24 = (24 - P.hosting.hours) * P.extraHourUsd;
const starterPick = 5 * tierUsd('web', 'easy') + 5 * tierUsd('crypto', 'easy') + 5 * tierUsd('osint', 'easy');

const COSTS: { item: string; diy: string; cyberhx: string }[] = [
  { item: 'Platform and scoreboard', diy: 'Free open-source software, plus a cloud server you rent and manage', cyberhx: `$${P.hosting.usd} per ${P.hosting.hours}-hour round, up to ${players} players` },
  { item: 'Challenges', diy: 'Your team\'s time: writing, testing and hosting each one', cyberhx: `From $${cheapest} each, or 25 included in the $${beginner.usd} package` },
  { item: 'Extra time', diy: 'More server hours and more organiser shifts', cyberhx: `$${P.extraHourUsd} per extra hour` },
  { item: 'More players', diy: 'A bigger server and load testing', cyberhx: `$${P.extraPlayersUsd} per extra ${players} players` },
  { item: 'Support during the event', diy: 'Your own team, awake for the whole event', cyberhx: 'Our team is online for the whole event' },
  { item: 'Certificates', diy: 'A template and a mail merge', cyberhx: 'Included in the packages' },
];

const SAVINGS: ReactNode[] = [
  <><b className="text-white">Keep it to one 8-hour round.</b> A shorter event needs fewer challenges, fewer support shifts and less server time, and beginners rarely play longer anyway.</>,
  <><b className="text-white">Run it online.</b> A venue, food and travel cost far more than the CTF itself.</>,
  <><b className="text-white">Use ready-made challenges.</b> Writing and testing a good challenge takes hours. Tested packs cost less than the time they replace.</>,
  <><b className="text-white">Get prizes sponsored.</b> Ask local companies, training providers and tool makers for vouchers, licences or swag. Many prefer giving products to giving cash.</>,
  <><b className="text-white">Send digital certificates.</b> Players share them on LinkedIn, which also promotes your next event for free.</>,
  <><b className="text-white">Promote through people, not ads.</b> Clubs, teachers, Discord servers, CTFtime and past participants bring players at no cost.</>,
  <><b className="text-white">Pay only for what you use.</b> Start from hosting and add challenges one by one, so you never buy a package bigger than your event.</>,
  <><b className="text-white">Ask for academic pricing.</b> Colleges and student clubs get a discount on every CyberHx package.</>,
];

const LOW_FAQ: Faq[] = [
  { q: 'What is the cheapest way to organize a CTF?', a: `If your team can write challenges and manage a server, an open-source scoreboard on a small cloud server is the cheapest in money, and the most expensive in time. If you want it handled, CyberHx hosting starts at $${P.hosting.usd} for an ${P.hosting.hours}-hour round with up to ${players} players, and challenges start at $${cheapest} each.` },
  { q: 'Can I host a CTF for free?', a: 'The scoreboard software can be free and open source. You still need a server to run it on, challenges, and people to build, secure and watch it. Free in money usually means paying in time.' },
  { q: 'How much does a campus CTF cost?', a: `With CyberHx, a complete campus CTF with hosting for ${P.hosting.hours} hours and 25 challenges is $${beginner.usd}, before the academic discount. Hosting alone is $${P.hosting.usd}.` },
  { q: 'Is CTFd free?', a: 'The open-source CTFd software is free to download and run on your own server. You pay for the server and you do the setup, security and monitoring yourself. Managed hosting, from any provider, is a paid service.' },
  { q: 'Can we use free cloud credits to host a CTF?', a: 'Yes. Many cloud providers give free credits to students and new accounts, and they can cover the servers for a small event. You still need someone who can set up, secure and watch those servers.' },
  { q: 'What are the hidden costs of hosting a CTF yourself?', a: 'Setup and learning time, separate servers for the challenges, extra capacity for the first hour when everyone logs in, and people awake to support players. The biggest risk is an outage during the event.' },
  { q: 'What is included in the hosting price?', a: `The CTF platform for an ${P.hosting.hours}-hour round, up to ${players} players, a live scoreboard, and our team online during the event. Extra hours are $${P.extraHourUsd} each and each extra ${players} players are $${P.extraPlayersUsd}.` },
  { q: 'Do I have to buy a package?', a: 'No. The builder starts from hosting and lets you add challenges by category and difficulty, extra hours and extra players. You see the total as you go.' },
  { q: 'What happens if the platform goes down during our event?', a: 'If there is any downtime from our side during your event, you get 100% of your money back.' },
  { q: 'How do we pay for prizes on a small budget?', a: 'Most low-budget CTFs use sponsored prizes: course vouchers, software licences, books and merchandise from companies that want to reach security students. Certificates and public recognition matter more to most players than cash.' },
  { q: 'How early do we need to book?', a: `At least ${booking.leadDays.hosting} days ahead for hosting only, ${booking.leadDays.prebuilt} days for a ready-made challenge pack and ${booking.leadDays.custom} days for custom challenges.` },
];

export function LowCostCtfPage() {
  const title = `Low-Cost CTF Hosting: Run a CTF on a Budget, from $${P.hosting.usd} | CyberHx`;
  const description = `What a Capture The Flag event really costs and how to run one on a small budget. Compare DIY and managed hosting, see example budgets, and host a CTF from $${P.hosting.usd} with challenges from $${cheapest} each.`;
  const BUDGETS: { name: string; who: string; lines: [string, number][] }[] = [
    { name: 'Hosting only', who: 'You already have challenges and want a reliable platform.', lines: [[`Hosting, ${P.hosting.hours} hours, up to ${players} players`, P.hosting.usd]] },
    { name: 'Small custom event', who: 'A club or class that wants a short, beginner-friendly CTF.', lines: [[`Hosting, ${P.hosting.hours} hours`, P.hosting.usd], ['5 easy Web, 5 easy Crypto and 5 easy OSINT challenges', starterPick]] },
    { name: 'Complete campus CTF', who: 'A department or fest that wants everything ready.', lines: [[`${beginner.name} package: hosting and 25 challenges, easy to medium`, beginner.usd]] },
    { name: '24-hour event', who: 'An open CTF that runs a full day.', lines: [[`${pro.name} package: hosting and 40 challenges, medium to hard`, pro.usd], [`${24 - P.hosting.hours} extra hours`, extraHours24]] },
  ];
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Low-cost CTF hosting',
    serviceType: 'Capture The Flag competition hosting',
    provider: { '@type': 'Organization', name: 'CyberHx', url: SITE },
    areaServed: 'Worldwide',
    url: SITE + LOW,
    description,
    offers: [
      { '@type': 'Offer', name: `CTF hosting, ${P.hosting.hours}-hour round`, price: P.hosting.usd, priceCurrency: 'USD', url: `${SITE}/host-your-ctf#build` },
      { '@type': 'Offer', name: `${beginner.name} CTF package`, price: beginner.usd, priceCurrency: 'USD', url: `${SITE}/host-your-ctf#packages` },
      { '@type': 'Offer', name: `${pro.name} CTF package`, price: pro.usd, priceCurrency: 'USD', url: `${SITE}/host-your-ctf#packages` },
    ],
  };
  return (
    <div className="min-h-screen bg-ink text-white">
      <Seo
        title={title}
        description={description}
        path={LOW}
        type="article"
        keywords="low cost ctf, cheap ctf hosting, affordable ctf platform, budget ctf event, ctf hosting price, organize ctf low budget, campus ctf cost"
        jsonLd={[articleLd('How to run a low-cost CTF', description, LOW), serviceLd, faqLd(LOW_FAQ), crumbLd('Low-cost CTF', LOW)]}
      />
      <Hero
        kicker="Low-cost CTF"
        title={<>Run a real CTF <span className="text-white/45">on a small budget.</span></>}
        lead={`A good CTF does not need a big budget. It needs tested challenges, a platform that stays up and people who answer questions. This page shows where the money goes, where you can save, and what an event costs with CyberHx: hosting from $${P.hosting.usd}, challenges from $${cheapest} each.`}
      >
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link to="/host-your-ctf#build" className="btn btn-lime">Price your CTF <ArrowRight size={17} /></Link>
          <a href="#budgets" className="text-[15px] font-semibold text-white/75 underline underline-offset-4 hover:text-white">See example budgets</a>
        </div>
      </Hero>

      <Block id="costs" title="Where the money goes in a CTF">
        <p>Whatever the size, a CTF has the same five costs. Knowing them is the first step to cutting them.</p>
        <Bullets items={[
          <><b className="text-white">Platform and servers:</b> the scoreboard and the machines the challenges run on.</>,
          <><b className="text-white">Challenges:</b> writing, testing and hosting them. Usually the largest cost, even when it is paid in volunteer hours.</>,
          <><b className="text-white">People:</b> organisers who set up, support players and stay awake during the event.</>,
          <><b className="text-white">Prizes and certificates:</b> optional in size, but players expect something.</>,
          <><b className="text-white">Promotion and venue:</b> close to zero for an online event shared through communities.</>,
        ]} />
      </Block>

      <div className="border-y border-white/[0.06] bg-[#070b15]">
        <Block id="compare" title="Do it yourself or have it hosted">
          <p>Both routes work. The honest difference is whether you pay in money or in time.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[16px]">
              <thead>
                <tr className="border-b border-white/[0.12] text-white/45"><th className="py-3 pr-6 font-medium">Cost</th><th className="py-3 pr-6 font-medium">Do it yourself</th><th className="py-3 font-medium">With CyberHx</th></tr>
              </thead>
              <tbody>
                {COSTS.map((c) => (
                  <tr key={c.item} className="border-b border-white/[0.06] align-top">
                    <th scope="row" className="py-3.5 pr-6 font-semibold text-white">{c.item}</th>
                    <td className="py-3.5 pr-6 text-white/60">{c.diy}</td>
                    <td className="py-3.5 text-white/80">{c.cyberhx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Do it yourself if your team has the skills and the weeks, and wants to learn by building. Have it hosted if your time is limited, the date is close, or the event must not fail in front of a department or a sponsor.</p>
        </Block>
      </div>

      <Block id="hidden" title="The hidden costs of a free CTF">
        <p>Free software does not make a free event. These are the costs first-time organisers do not budget for:</p>
        <Bullets items={[
          <><b className="text-white">Setup and learning time.</b> Installing, securing and configuring a scoreboard, then learning how it behaves under load.</>,
          <><b className="text-white">Challenge servers.</b> The scoreboard is cheap to run. Web, pwn and Boot2Root challenges need their own machines, and those cost more than the scoreboard.</>,
          <><b className="text-white">Scaling for the first hour.</b> Everyone logs in at once. A server sized for the average is too small for the start.</>,
          <><b className="text-white">An outage during the event.</b> It cannot be bought back, and it is what players remember.</>,
          <><b className="text-white">Night shifts.</b> Someone has to watch the servers and answer players for the whole event.</>,
        ]} />
        <p>Cloud providers often give students and new accounts free credits, which can cover the servers for a small event. They do not cover the time.</p>
      </Block>

      <Block id="budgets" title="Example budgets">
        <p>Four real configurations, priced from our public price list. Prices are in US dollars and are the total you pay.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {BUDGETS.map((b) => {
            const total = b.lines.reduce((n, [, usd]) => n + usd, 0);
            return (
              <div key={b.name} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <h3 className="font-display text-2xl text-white">{b.name}</h3>
                <p className="mt-1 text-[15px] leading-6 text-white/50">{b.who}</p>
                <ul className="mt-5 space-y-2 text-[15px] leading-6">
                  {b.lines.map(([label, usd]) => (
                    <li key={label} className="flex justify-between gap-4"><span className="text-white/65">{label}</span><span className="tabular-nums text-white">${usd}</span></li>
                  ))}
                </ul>
                <p className="mt-5 flex items-baseline justify-between border-t border-white/[0.08] pt-4"><span className="text-[15px] text-white/50">Total</span><span className="font-display text-3xl text-lime">${total}</span></p>
              </div>
            );
          })}
        </div>
        <p>Your event will differ. The <A to="/host-your-ctf#build">builder</A> shows the exact total as you add challenges, hours and players, and the full list is on the <A to="/pricing">pricing page</A>.</p>
      </Block>

      <Block id="save" title="Eight ways to cut the cost without cutting quality">
        <Bullets items={SAVINGS} />
      </Block>

      <Block id="never-cut" title="What not to save on">
        <Bullets items={[
          'Testing. Every challenge must be solved by someone who did not write it.',
          'Uptime. A scoreboard that falls over in the first ten minutes loses the room.',
          'Support. Players forgive a hard challenge, not silence.',
          'Fair results. Check the top teams before you announce winners.',
        ]} />
        <p>If you are planning the whole event, our <A to={HOW}>step-by-step guide to organizing a CTF</A> covers each of these in order.</p>
      </Block>

      <FaqList title="Questions about cost" faq={LOW_FAQ} />
      <MoreGuides current={LOW} />

      <Cta
        title="See your exact price in a minute"
        text={`Start from $${P.hosting.usd} hosting and add only what your event needs. Colleges and student clubs get academic pricing.`}
        primary={{ label: 'Open the CTF builder', to: '/host-your-ctf#build' }}
        secondary={{ label: 'Read the full organising guide', to: HOW }}
      />
    </div>
  );
}
