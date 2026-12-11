import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../features/seo/Seo';
import { builderPricing as P, builderCategories, booking } from '../data/hosting';
import { CTF_GUIDES } from '../data/ctfGuideList';
import { A, Block, Bullets, Cta, FaqList, Hero, MoreGuides, articleLd, beginner, cheapest, crumbLd, faqLd, players, pro } from './CtfGuidePages';

/* Organiser guides, one page per topic people search for. Each is plain text so the prerendered HTML carries everything.
   The list (order, labels) is in data/ctfGuideList.ts; /guides is the hub. Prices come from data/hosting.ts. */

type Faq = { q: string; a: string };
type Guide = {
  path: string;
  kicker: string;
  h1: ReactNode;
  headline: string;
  title: string;
  description: string;
  keywords: string;
  lead: string;
  sections: { id: string; title: string; body: ReactNode; tint?: boolean }[];
  faq: Faq[];
  faqTitle: string;
  cta: { title: string; text: string; primary: { label: string; to: string }; secondary: { label: string; to: string } };
};

const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[560px] text-left text-[16px]">
      <thead><tr className="border-b border-white/[0.12] text-white/45">{head.map((h) => <th key={h} className="py-3 pr-6 font-medium">{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-white/[0.06] align-top">
            {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="py-3.5 pr-6 font-semibold text-white">{c}</th> : <td key={j} className="py-3.5 pr-6 text-white/65">{c}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Steps = ({ items }: { items: ReactNode[] }) => (
  <ol className="space-y-3">
    {items.map((x, i) => (
      <li key={i} className="flex gap-4"><span className="font-display mt-0.5 w-6 shrink-0 text-lime tabular-nums">{i + 1}</span><span>{x}</span></li>
    ))}
  </ol>
);

/** Text meant to be copied: a rule set, an email. */
const Copy = ({ children }: { children: string }) => (
  <pre className="whitespace-pre-wrap rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 font-sans text-[15px] leading-7 text-white/75 sm:p-6">{children}</pre>
);

const B = ({ children }: { children: ReactNode }) => <b className="text-white">{children}</b>;
const dyn = P.dynamicFlagsUsd;
const hostLine = `Hosting starts at $${P.hosting.usd} for an ${P.hosting.hours}-hour round with up to ${players} players, and complete packages at $${beginner.usd}.`;

const RULES = `1. Eligibility
[Event name] is open to [students of X / anyone / employees of X]. Teams have 1 to [4] members. A player can be in one team only.

2. Time
The CTF starts on [date] at [time] UTC and ends at [time] UTC. Flags submitted after the end do not count.

3. Flags
All flags have the format [CTF{...}] unless a challenge says otherwise. Flags are case-sensitive.

4. Scoring
Each challenge has points. [With dynamic scoring, a challenge is worth fewer points as more teams solve it.] If two teams have the same score, the team that reached it first ranks higher.

5. Not allowed
- Sharing flags, solutions or hints with other teams during the event.
- Attacking the scoreboard, the infrastructure or other teams.
- Denial of service, or automated scanning that is not needed for a challenge.
- Brute-forcing flags or the flag submission form.
- Playing with more than one account or team.

6. AI tools
[AI assistants are allowed. / AI assistants are not allowed.] In both cases, you must be able to explain your solution.

7. Hints and support
Ask organisers in [the support channel]. Hints, when given, are announced to every team at the same time.

8. Write-ups
The top [10] teams must send write-ups for their solved challenges within [24] hours of the end. Teams that do not are removed from the final ranking.

9. Prizes
[Prizes]. Winners are confirmed after the write-up check. [Prize eligibility, for example students only or one country only.]

10. Decisions
Organisers can disqualify a team that breaks these rules. Their decision is final. Rules may be updated before the start, and changes will be announced in [the announcements channel].`;

const SPONSOR_EMAIL = `Subject: Sponsorship: [Event name], a [campus / national / international] CTF on [date]

Hi [Name],

I'm [your name] from [club / college / company]. On [date] we are running [Event name], a Capture The Flag competition for [who plays].

- Expected players: [number], from [colleges / countries]
- Format: [online, 8 hours, Jeopardy style]
- Last edition: [teams, countries, a link], or "This is our first edition"

We would like [Company] to support the event with [3 course vouchers / licences for the top 3 teams / cloud credits / merchandise].

In return:
- your logo on the event page and the scoreboard
- a mention in our emails and social posts to all participants
- a thank-you in the results announcement, and a short report with the final numbers

If this sounds interesting, I can send the full proposal or join a short call.

Thank you,
[Name, role, phone]`;

const GUIDES: Guide[] = [
  /* ───────── what is a ctf ───────── */
  {
    path: '/what-is-a-ctf',
    kicker: 'What is a CTF?',
    h1: <>What is a CTF <span className="text-white/45">in cybersecurity?</span></>,
    headline: 'What is a CTF (Capture The Flag) in cybersecurity?',
    title: 'What Is a CTF in Cybersecurity? Capture The Flag Explained | CyberHx',
    description: 'CTF means Capture The Flag: a cybersecurity competition where you solve hacking challenges to find hidden flags. How it works, the formats, the categories, who can play and how to start.',
    keywords: 'what is ctf, ctf meaning, capture the flag cybersecurity, ctf full form, ctf in cyber security, what is a ctf competition, ctf for beginners',
    lead: 'CTF stands for Capture The Flag. It is a cybersecurity competition where players solve security challenges, and each solved challenge reveals a hidden piece of text called a flag. Submit the flag, get points, climb the scoreboard. It is legal, hands-on, and the most common way people learn and prove hacking skills.',
    sections: [
      {
        id: 'how', title: 'How a CTF works',
        body: (
          <>
            <Steps items={[
              'You register alone or as a team on the CTF platform.',
              'When the event starts, a board of challenges opens. Each has a description, sometimes a file or a link to a target, and a point value.',
              <>You find the vulnerability or the hidden data, and it gives you a flag such as <code className="text-white">CTF&#123;y0u_f0und_1t&#125;</code>.</>,
              'You submit the flag. If it is correct, your team gets the points.',
              'When the clock stops, the team with the most points wins.',
            ]} />
            <p>Events last from a few hours to two days. Most are online and free to enter.</p>
          </>
        ),
      },
      {
        id: 'types', title: 'The main types of CTF',
        body: (
          <>
            <Bullets items={[
              <><B>Jeopardy:</B> independent challenges sorted by category and difficulty. The most common type and the best for beginners.</>,
              <><B>Attack-Defense:</B> every team gets the same vulnerable services, patches its own and attacks the others.</>,
              <><B>Boot2Root:</B> a full machine. You get a foothold, then escalate to root.</>,
              <><B>King of the Hill:</B> teams fight to take and hold control of the same machine.</>,
            ]} />
            <p>Our <A to="/ctf-formats">comparison of CTF formats</A> explains each one in detail.</p>
          </>
        ),
      },
      {
        id: 'categories', title: 'What the challenges are about',
        body: (
          <>
            <p>A Jeopardy CTF is split into categories. The usual ones are web security, cryptography, forensics, OSINT, reverse engineering, binary exploitation (pwn) and steganography. Each tests a different skill, so a team does best when its members cover different categories.</p>
            <p>See <A to="/ctf-challenge-categories">CTF challenge categories explained</A> for what each one involves.</p>
          </>
        ),
      },
      {
        id: 'why', title: 'Why people play, and why organisations run them', tint: true,
        body: (
          <Bullets items={[
            <><B>Students</B> learn by doing. A solved challenge teaches more than a chapter read.</>,
            <><B>Job seekers</B> use results and write-ups as proof of skill.</>,
            <><B>Colleges</B> use CTFs to make security courses practical and to find their strongest students.</>,
            <><B>Companies</B> use them to train security teams and to hire by skill, not by CV.</>,
          ]} />
        ),
      },
      {
        id: 'start', title: 'How to start playing',
        body: (
          <>
            <Steps items={[
              'Learn the basics of Linux, networking and one scripting language such as Python.',
              'Solve practice challenges at your own pace before joining a live event.',
              'Join a beginner-friendly CTF and aim to solve one challenge.',
              'After the event, read the write-ups for the challenges you could not solve. This is where most of the learning happens.',
            ]} />
            <p>Every public CyberHx CTF is free to enter. See the <A to="/events">upcoming events</A>, or practise first on <a href="https://academy.cyberhx.com" className="text-lime underline underline-offset-4">CyberHx Academy</a>.</p>
          </>
        ),
      },
    ],
    faqTitle: 'Common questions about CTFs',
    faq: [
      { q: 'What does CTF stand for?', a: 'CTF stands for Capture The Flag. In cybersecurity it means a competition where players solve security challenges to find hidden text strings called flags.' },
      { q: 'Is a CTF legal?', a: 'Yes. CTF challenges are built to be attacked, and you only attack the targets the organisers give you. The skills are the same as real hacking, but the environment is made for it.' },
      { q: 'Can a beginner play a CTF?', a: 'Yes. Most Jeopardy CTFs have easy challenges for first-time players. Start with a beginner-friendly event, try to solve one challenge, and read the write-ups afterwards.' },
      { q: 'What is a flag in a CTF?', a: 'A flag is a secret piece of text, usually in a fixed format such as CTF{...}, that proves you solved a challenge. You submit it on the platform to get points.' },
      { q: 'Do I need a team to play?', a: 'Not always. Many CTFs allow solo players, but teams of two to four do better because members can cover different categories.' },
      { q: 'How much does it cost to play a CTF?', a: 'Most CTFs are free to play. Every public CyberHx CTF is free to enter.' },
      { q: 'Does a CTF help in getting a job?', a: 'It can. CTF results, rankings and write-ups show practical skill, and many companies run hiring CTFs to shortlist candidates.' },
    ],
    cta: { title: 'Play one, or run your own', text: 'Join a free CyberHx CTF to see how it feels, or host one for your college, company or community.', primary: { label: 'See upcoming CTFs', to: '/events' }, secondary: { label: 'How to organize a CTF', to: '/how-to-organize-a-ctf' } },
  },

  /* ───────── checklist ───────── */
  {
    path: '/ctf-checklist',
    kicker: 'CTF checklist',
    h1: <>The CTF organiser's checklist, <span className="text-white/45">start to finish.</span></>,
    headline: 'CTF organiser checklist: before, during and after the event',
    title: 'CTF Organiser Checklist: Before, During and After the Event | CyberHx',
    description: 'A complete checklist for organising a Capture The Flag event: planning, challenges, platform, rules, promotion, event day and closing. Tick each item so nothing is missed.',
    keywords: 'ctf checklist, ctf event checklist, ctf planning checklist, organize ctf checklist, ctf event planning, ctf organizer guide',
    lead: 'Most CTF problems come from one forgotten task: an untested challenge, a missing backup, a rule nobody wrote down. This checklist puts every task in order. Copy it into your team document and tick items as you go.',
    sections: [
      { id: 'plan', title: 'Planning (6 to 8 weeks before)', body: <Bullets items={['Goal and audience written down.', 'Format chosen: Jeopardy for a first event.', 'Online, on-site or both decided.', 'Date and duration fixed, with exams, holidays and other CTFs checked.', 'Team size limit decided.', 'Roles assigned: lead, challenge authors, infrastructure, support, promotion.', 'Budget agreed and platform chosen.', 'Sponsors and prizes approached.']} /> },
      { id: 'challenges', title: 'Challenges (6 to 2 weeks before)', body: <Bullets items={['Challenge list planned by category and difficulty.', 'One easy "first flag" challenge included.', 'One flag format for the whole event.', 'Every challenge solved by someone who did not write it.', 'Every challenge tried against an AI assistant.', 'Official solution written for every challenge.', 'Hints prepared in advance.', 'Points or dynamic scoring configured.']} /> },
      { id: 'platform', title: 'Platform and infrastructure (2 weeks to 1 day before)', tint: true, body: <Bullets items={['Scoreboard and challenges on separate servers.', 'Challenge services isolated, with resource limits.', 'Rate limits on login and flag submission.', 'Load test with more users than expected.', 'Backups working and tested.', 'A way to restart each challenge quickly.', 'Monitoring that shows whether each challenge is up.', 'Full dry run with a test team.']} /> },
      { id: 'people', title: 'Rules, registration and promotion', body: <Bullets items={['Rules published, including AI tools and flag sharing.', 'Registration page live with date and time in UTC.', 'Event listed on CTFtime if it is open.', 'Discord ready: rules, announcements, chat, support.', 'Posts in clubs, groups and social channels.', 'Reminders scheduled: one week, one day and one hour before.', 'Support shifts agreed for the whole event.']} /> },
      { id: 'day', title: 'Event day', body: <Bullets items={['Backup taken just before the start.', 'Start on time and announce it.', 'At least two organisers online at all times.', 'Every fix or change announced to all teams.', 'Wrong submissions watched for unclear challenges.', 'Scoreboard frozen in the last hour.', 'Final backup taken at the end.']} /> },
      { id: 'after', title: 'After the event', tint: true, body: <><Bullets items={['Write-ups collected from the top teams.', 'Results verified, then announced.', 'Certificates sent to every participant.', 'Prizes sent.', 'Official write-ups published.', 'Numbers shared with sponsors and your department.', 'Feedback form sent.', 'Notes written for next year.']} /><p>Each item is explained in the <A to="/how-to-organize-a-ctf">step-by-step guide to organizing a CTF</A>.</p></> },
    ],
    faqTitle: 'Questions about planning',
    faq: [
      { q: 'What is the first thing to do when organizing a CTF?', a: 'Write down who the CTF is for and what a good result looks like. The format, difficulty, length and rules all follow from that.' },
      { q: 'What is the most commonly forgotten task?', a: 'Testing. Challenges that were never solved by a second person are the main reason CTFs go wrong, followed by missing backups and unclear rules.' },
      { q: 'How early should I start?', a: 'Six to eight weeks ahead if you build everything yourself. One to two weeks is possible with a managed platform and ready-made challenges.' },
      { q: 'Can CyberHx take some of these tasks off our list?', a: `Yes. We cover the platform, hosting, challenges, live support and certificates, so your team keeps the planning, rules and promotion. ${hostLine}` },
    ],
    cta: { title: 'Cross half the list off', text: `CyberHx handles the platform, the challenges, the event-day support and the certificates. ${hostLine}`, primary: { label: 'Host your CTF with CyberHx', to: '/host-your-ctf' }, secondary: { label: 'Read the full guide', to: '/how-to-organize-a-ctf' } },
  },

  /* ───────── formats ───────── */
  {
    path: '/ctf-formats',
    kicker: 'CTF formats',
    h1: <>Jeopardy, Attack-Defense, King of the Hill: <span className="text-white/45">which CTF format?</span></>,
    headline: 'CTF formats compared: Jeopardy, Attack-Defense, King of the Hill and Boot2Root',
    title: 'CTF Formats: Jeopardy vs Attack-Defense vs King of the Hill | CyberHx',
    description: 'The types of CTF compared: Jeopardy, Attack-Defense, King of the Hill, Boot2Root and mixed. How each works, who it suits, how hard it is to run, and which to pick for your event.',
    keywords: 'ctf formats, types of ctf, jeopardy ctf, attack defense ctf, king of the hill ctf, boot2root, jeopardy vs attack defense, ctf types explained',
    lead: 'The format decides everything else: how many challenges you need, how much infrastructure, how experienced the players must be and how the scoreboard works. Here is how each format works and when to choose it.',
    sections: [
      {
        id: 'compare', title: 'The formats side by side',
        body: (
          <Table head={['Format', 'How it works', 'Best for', 'Effort to run']} rows={[
            ['Jeopardy', 'A board of independent challenges by category. Each flag gives points.', 'Beginners, campus events, hiring, large open CTFs', 'Low'],
            ['Attack-Defense', 'Each team defends its own copy of vulnerable services and attacks the others, round by round.', 'Experienced teams, finals', 'High'],
            ['King of the Hill', 'Teams compete to take and keep control of shared machines.', 'Live shows, small on-site finals', 'Medium to high'],
            ['Boot2Root', 'Full machines: find a way in, then escalate to root.', 'Pentest training, practical exams', 'Medium'],
            ['Mixed', 'A Jeopardy board with machines, a chain or a short Attack-Defense round.', 'Second and third editions', 'Medium'],
          ]} />
        ),
      },
      {
        id: 'jeopardy', title: 'Jeopardy',
        body: (
          <>
            <p>Named after the quiz show, because the board looks like one: categories across the top, point values down the side. Players pick any challenge in any order.</p>
            <Bullets items={[
              <><B>Why it works:</B> one broken challenge does not stop the event, beginners can stay in the categories they know, and it scales from 20 players to several thousand.</>,
              <><B>Watch out for:</B> flag sharing, which is easy here, and a difficulty curve that is too steep.</>,
              <><B>Scoring:</B> static points, or dynamic scoring where a challenge loses value as more teams solve it.</>,
            ]} />
          </>
        ),
      },
      {
        id: 'ad', title: 'Attack-Defense',
        body: (
          <>
            <p>Every team gets an identical server with vulnerable services. In each round, an organiser bot plants new flags in every service and checks that the service still works. Teams steal flags from others, patch their own services, and lose points if their service goes down.</p>
            <Bullets items={[
              <><B>Why it works:</B> it is the closest format to real defence and attack, and it is exciting to watch.</>,
              <><B>Watch out for:</B> the infrastructure. You need a network per team, a game server, service checkers and people who can fix things live.</>,
              <><B>Not for:</B> a first event, or players who have never played Jeopardy.</>,
            ]} />
          </>
        ),
      },
      {
        id: 'koth', title: 'King of the Hill and Boot2Root', tint: true,
        body: (
          <>
            <p><B>King of the Hill</B> puts all teams on the same machines. You score for every minute your team holds a machine, so you must break in and then keep others out. It needs careful resets and clear rules about what teams may do to a machine.</p>
            <p><B>Boot2Root</B> gives each team a full machine with a path from an outside foothold to root access. It feels like a penetration test and suits practical training. It needs an instance per team, which is where the cost is.</p>
          </>
        ),
      },
      {
        id: 'choose', title: 'Which one should you choose?',
        body: (
          <>
            <Bullets items={[
              <><B>First CTF, college fest or hiring:</B> Jeopardy.</>,
              <><B>Pentest training:</B> Jeopardy with Boot2Root machines.</>,
              <><B>A final for your top teams:</B> a harder Jeopardy round, or Attack-Defense if your team has run one before.</>,
              <><B>You want one memorable thing:</B> add a chained challenge, where each flag unlocks the next stage of a story.</>,
            ]} />
            <p>CyberHx packages are Jeopardy style, with Boot2Root machines and our chained challenge in the {pro.name} package. See <A to="/host-your-ctf#packages">the packages</A>.</p>
          </>
        ),
      },
    ],
    faqTitle: 'Questions about formats',
    faq: [
      { q: 'What is a Jeopardy-style CTF?', a: 'A CTF where challenges are independent and grouped by category and points, like a quiz board. Players solve them in any order and submit a flag for each.' },
      { q: 'What is an Attack-Defense CTF?', a: 'A CTF where each team runs the same vulnerable services, defends its own copy and attacks the other teams. Points come from stealing flags, keeping services running and defending them.' },
      { q: 'Which CTF format is best for beginners?', a: 'Jeopardy. Beginners can choose easy challenges in the categories they know, and they do not need to defend anything.' },
      { q: 'What is King of the Hill in a CTF?', a: 'A format where teams attack shared machines and score for the time they keep control, so they must also stop other teams from taking over.' },
      { q: 'What is a Boot2Root challenge?', a: 'A full vulnerable machine. You find an initial way in, then escalate privileges until you have root or administrator access, usually collecting a user flag and a root flag.' },
      { q: 'Can one event mix formats?', a: 'Yes. A common mix is a Jeopardy board that includes a few Boot2Root machines or a chained challenge. Attack-Defense is usually kept for a separate final.' },
    ],
    cta: { title: 'Start with a format that works', text: `Our packages are Jeopardy CTFs with tested challenges, and the ${pro.name} package adds Boot2Root and the chained challenge. ${hostLine}`, primary: { label: 'See the packages', to: '/host-your-ctf#packages' }, secondary: { label: 'How to organize a CTF', to: '/how-to-organize-a-ctf' } },
  },

  /* ───────── categories ───────── */
  {
    path: '/ctf-challenge-categories',
    kicker: 'Challenge categories',
    h1: <>CTF challenge categories, <span className="text-white/45">explained.</span></>,
    headline: 'CTF challenge categories explained: web, crypto, forensics, OSINT, reverse, pwn and more',
    title: 'CTF Challenge Categories Explained: Web, Crypto, Forensics, OSINT | CyberHx',
    description: 'Every CTF challenge category explained: web, cryptography, forensics, OSINT, reverse engineering, pwn, steganography, mobile and Boot2Root. What each tests, example tasks, and how to mix them.',
    keywords: 'ctf challenge categories, ctf categories, ctf challenges, web ctf, crypto ctf, forensics ctf, osint ctf, reverse engineering ctf, pwn ctf, steganography ctf, buy ctf challenges',
    lead: 'A Jeopardy CTF sorts its challenges into categories, and each category tests a different skill. Knowing them helps players pick where to start and helps organisers build a balanced board.',
    sections: [
      {
        id: 'list', title: 'The categories',
        body: (
          <div className="space-y-6">
            {([
              ['Web', 'Find and exploit flaws in a web application: SQL injection, cross-site scripting, SSRF, broken authentication, logic bugs. The most popular category and the closest to bug bounty work.', '/ctf-categories/web-exploitation'],
              ['Cryptography', 'Break or misuse encryption: classic ciphers for beginners, weak RSA keys, bad randomness and custom schemes for experts. Needs maths and scripting.', '/ctf-categories/cryptography'],
              ['Forensics', 'Investigate evidence: network captures, memory dumps, disk images, logs and damaged files. The job of an incident responder in miniature.', '/ctf-categories/forensics'],
              ['OSINT', 'Open-source intelligence. Use public information such as photos, usernames, maps and old web pages to track down a person, place or secret. Very beginner-friendly.', '/ctf-categories/osint'],
              ['Reverse engineering', 'Work out what a compiled program does without its source code, then find the input or key it checks for.', '/ctf-categories/reverse-engineering'],
              ['Pwn (binary exploitation)', 'Exploit memory bugs such as buffer overflows in a running program to take control of it. The hardest category for most players.', '/ctf-categories/pwn'],
              ['Steganography', 'Find data hidden inside images, audio or other files.'],
              ['Mobile', 'Take apart an Android app to find hidden secrets, weak storage or insecure communication.'],
              ['Boot2Root', 'A complete machine. Get a foothold from outside, then escalate to root.'],
              ['Misc', 'Anything else: programming puzzles, trivia, hardware, games, and the "sanity check" that gives every team a first flag.'],
            ] as [string, string, string?][]).map(([name, text, href]) => (
              <div key={name}>
                <h3 className="font-display text-2xl text-white">{name}</h3>
                <p className="mt-2">{text}</p>
                {href && <p className="mt-2"><A to={href}>Read the full {({ Web: 'web exploitation', OSINT: 'OSINT', 'Pwn (binary exploitation)': 'PWN' } as Record<string, string>)[name] ?? name.toLowerCase()} guide</A></p>}
              </div>
            ))}
          </div>
        ),
      },
      {
        id: 'space', title: 'Space CTF categories',
        body: (
          <div className="space-y-6">
            <p>Space security CTFs, such as <A to="/events/beyond-the-earth">Null Origin: Beyond the Earth</A>, add categories about satellites and the systems around them:</p>
            {([
              ['SATCOM, RF and SDR', 'Radio signals and satellite links. Find a signal in a recording, demodulate it and decode the packets inside.', '/ctf-categories/satcom-rf-sdr', 'SATCOM, RF and SDR'],
              ['Orbital mechanics', 'How satellites move. Work out where a satellite is, when it passes over a ground station or how to move it on a fuel budget.', '/ctf-categories/orbital-mechanics', 'orbital mechanics'],
              ['GNSS', 'Satellite navigation data, the data behind GPS. Read position logs, tracks, timestamps and satellite files to find the flag.', '/ctf-categories/gnss', 'GNSS'],
            ] as const).map(([name, text, href, label]) => (
              <div key={name}>
                <h3 className="font-display text-2xl text-white">{name}</h3>
                <p className="mt-2">{text}</p>
                <p className="mt-2"><A to={href}>Read the full {label} guide</A></p>
              </div>
            ))}
            <p>New to space CTFs? Start with our <A to="/space-security-ctf">space security CTF guide</A>.</p>
          </div>
        ),
      },
      {
        id: 'mix', title: 'How to mix categories for your event', tint: true,
        body: (
          <>
            <Bullets items={[
              <><B>Beginners or a campus fest:</B> web, OSINT, crypto, forensics and steganography, mostly easy and medium.</>,
              <><B>Hiring for a security role:</B> the categories that match the job. Web and Boot2Root for pentesters, forensics for SOC and incident response.</>,
              <><B>Open competitive CTF:</B> all the main categories, with pwn and reverse engineering to separate the top teams.</>,
            ]} />
            <p>Whatever the mix, spread the difficulty inside each category, so every player finds a challenge at their level in the category they like.</p>
          </>
        ),
      },
      {
        id: 'price', title: 'Challenges you can add to your CTF',
        body: (
          <>
            <p>With CyberHx you can build an event challenge by challenge. These are the categories in our builder and where their prices start. Our packages also include forensics and pwn challenges.</p>
            <Table head={['Category', 'What you get', 'From']} rows={builderCategories.map((c) => [c.name, c.blurb, `$${Math.min(...c.tiers.map((t) => t.usd))} each`])} />
            <p>Each category comes in difficulty levels from easy to insane. The <A to="/host-your-ctf#build">builder</A> shows the total as you add them. Our challenges are also <A to="/ai-proof-ctf-challenges">built so AI tools cannot solve them</A> for the player.</p>
          </>
        ),
      },
    ],
    faqTitle: 'Questions about categories',
    faq: [
      { q: 'What are the main categories in a CTF?', a: 'Web, cryptography, forensics, OSINT, reverse engineering and binary exploitation (pwn). Many CTFs add steganography, mobile, Boot2Root and a miscellaneous category.' },
      { q: 'Which CTF category is easiest for beginners?', a: 'OSINT and easy web or cryptography challenges. They need curiosity and basic tools more than deep technical knowledge.' },
      { q: 'What does pwn mean in a CTF?', a: 'Pwn is binary exploitation: finding a memory bug in a running program and using it to take control, usually to read the flag from the server.' },
      { q: 'What is the difference between forensics and steganography?', a: 'Forensics investigates evidence such as network captures, memory and disk images. Steganography is about finding data deliberately hidden inside another file, such as an image.' },
      { q: 'How many categories should a CTF have?', a: 'Four or five for an 8-hour beginner event. Larger open CTFs usually cover six to eight.' },
      { q: 'Can I buy CTF challenges for my event?', a: `Yes. With CyberHx you can add ready-made challenges by category and difficulty from $${cheapest} each, or have custom challenges written for your theme.` },
    ],
    cta: { title: 'Build your board', text: `Pick the categories and difficulty you want, from $${cheapest} a challenge, on top of $${P.hosting.usd} hosting.`, primary: { label: 'Open the CTF builder', to: '/host-your-ctf#build' }, secondary: { label: 'See ready-made packages', to: '/host-your-ctf#packages' } },
  },

  /* ───────── AI-proof ───────── */
  {
    path: '/ai-proof-ctf-challenges',
    kicker: 'AI-proof challenges',
    h1: <>CTF challenges <span className="text-white/45">AI cannot solve for you.</span></>,
    headline: 'CTF challenges that AI cannot solve',
    title: 'AI-Proof CTF Challenges: A CTF That ChatGPT Cannot Solve | CyberHx',
    description: 'AI assistants now solve ordinary CTF challenges in one prompt, which breaks scoreboards and hiring CTFs. How CyberHx builds challenges that AI tools cannot solve for the player, and how to protect your own event.',
    keywords: 'ai proof ctf, ctf challenges ai cannot solve, chatgpt ctf, ai resistant ctf challenges, ctf ai cheating, llm ctf, anti ai ctf',
    lead: 'A player can paste a classic CTF challenge into an AI assistant and get the flag back in seconds. When that happens, the scoreboard measures who has the best prompt, not who has the skill. CyberHx challenges are built so that AI tools cannot solve them for the player.',
    sections: [
      {
        id: 'problem', title: 'Why AI breaks an ordinary CTF',
        body: (
          <>
            <p>Many traditional challenges are a single file with one well-known trick: a classic cipher, a textbook SQL injection, a small encoded string. AI assistants have seen thousands of these and their write-ups. For an organiser, that causes three problems:</p>
            <Bullets items={[
              <><B>Rankings stop meaning anything.</B> Beginners with an AI tool outscore people who understand the work.</>,
              <><B>Hiring CTFs shortlist the wrong people.</B> You wanted skill and you measured copy and paste.</>,
              <><B>Students stop learning.</B> The flag arrives without the understanding.</>,
            ]} />
          </>
        ),
      },
      {
        id: 'how', title: 'How we build challenges AI cannot solve', tint: true,
        body: (
          <>
            <p>A rule that says "no AI" is not enough, because it cannot be enforced online. The protection has to be in the challenge.</p>
            <Bullets items={[
              <><B>Live targets, not static files.</B> The answer depends on how a running service behaves at that moment, which an assistant cannot see from a pasted description.</>,
              <><B>Chained challenges.</B> In the CyberHx chained challenge, OSINT, forensics and crypto are linked into one run. Each flag is the input to the next stage, so there is no single prompt that gives the answer.</>,
              <><B>Custom logic.</B> Challenges are written around our own code and stories, not copied from public sets whose solutions are already online.</>,
              <><B>Full machines.</B> Boot2Root targets need exploration, choices and many steps on a live system.</>,
              <><B>Dynamic flags.</B> Every team gets a different flag for the same challenge, so a flag produced or shared elsewhere does not work for anyone else.</>,
              <><B>Write-ups for the top teams.</B> A team that cannot explain its solution does not keep its rank.</>,
            ]} />
            <p>Players can still use AI the way professionals do, to explain a concept or write a helper script. What it cannot do is play the CTF for them.</p>
          </>
        ),
      },
      {
        id: 'own', title: 'Protecting your own challenges',
        body: (
          <>
            <p>If you write your own challenges, test each one against an AI assistant before the event:</p>
            <Steps items={[
              'Paste the full challenge text and files into an assistant and ask for the flag.',
              'If it solves the challenge in one or two prompts, the challenge is too standard.',
              'Add a stage that needs interaction with your live service, or make the output of one step the key to the next.',
              'Replace public or textbook code with your own.',
              'Test again, and have a person solve it to confirm it is still fair.',
            ]} />
            <p>Then state your AI policy in the <A to="/ctf-rules-template">rules</A> and plan the rest of your <A to="/ctf-anti-cheat">anti-cheat measures</A>.</p>
          </>
        ),
      },
      {
        id: 'who', title: 'Who needs this most',
        body: (
          <Bullets items={[
            <><B>Companies running a hiring CTF.</B> The shortlist must reflect real ability. See <A to="/corporate-ctf">CTFs for companies</A>.</>,
            <><B>Colleges running graded or ranked events.</B> Marks and prizes should go to the students who did the work. See <A to="/college-ctf">college CTFs</A>.</>,
            <><B>Any CTF with prizes.</B> The bigger the prize, the more people try shortcuts.</>,
          ]} />
        ),
      },
    ],
    faqTitle: 'Questions about AI and CTFs',
    faq: [
      { q: 'Can ChatGPT solve CTF challenges?', a: 'It can solve many standard ones, especially single-file challenges built on a well-known trick. It struggles with challenges that need interaction with a live target, several chained stages, or custom logic it has not seen.' },
      { q: 'Can AI solve CyberHx challenges?', a: 'Our challenges are built so that AI tools cannot solve them for the player. They use live targets, chained stages, custom logic and full machines, and dynamic flags give every team a different flag.' },
      { q: 'Should AI tools be banned in a CTF?', a: 'A ban cannot be enforced in an online event. It is better to design challenges that AI cannot solve alone, say clearly what is allowed, and ask the top teams for write-ups.' },
      { q: 'How do I know if a participant used AI to cheat?', a: 'Ask for a write-up or a short call where they explain their solution. Very fast solves across unrelated categories and answers that the player cannot explain are the usual signs.' },
      { q: 'What is a chained challenge?', a: 'A challenge made of linked stages, where the flag or output of one stage is needed for the next. The CyberHx chained challenge links OSINT, forensics and crypto into one run.' },
      { q: 'Do dynamic flags stop AI use?', a: 'They stop flag sharing: every team has its own flag for a challenge, so a flag copied from another team or from the internet fails and shows who shared it. Combined with challenge design, they keep the scoreboard honest.' },
    ],
    cta: { title: 'Run a CTF that measures skill', text: `The ${pro.name} package includes the chained challenge and Boot2Root for $${pro.usd}. Dynamic flags can be added to any build.`, primary: { label: 'See the packages', to: '/host-your-ctf#packages' }, secondary: { label: 'How to stop cheating', to: '/ctf-anti-cheat' } },
  },

  /* ───────── anti-cheat ───────── */
  {
    path: '/ctf-anti-cheat',
    kicker: 'Anti-cheat',
    h1: <>How to stop cheating <span className="text-white/45">in a CTF.</span></>,
    headline: 'How to stop cheating in a CTF: flag sharing, multiple accounts and AI',
    title: 'How to Prevent Cheating in a CTF: Dynamic Flags and More | CyberHx',
    description: 'How players cheat in CTFs and how to stop it: flag sharing, multiple accounts, AI tools and attacks on the platform. Dynamic flags, rate limits, write-up checks and clear rules.',
    keywords: 'ctf cheating, ctf anti cheat, prevent flag sharing, dynamic flags ctf, ctf flag sharing detection, ctf plagiarism, fair ctf',
    lead: 'The moment a CTF has prizes, marks or job offers attached, some players look for shortcuts. Most cheating is simple, and most of it can be prevented or caught with a few measures set up before the event.',
    sections: [
      {
        id: 'ways', title: 'How people cheat',
        body: (
          <Table head={['Method', 'What it looks like', 'What stops it']} rows={[
            ['Flag sharing', 'Friends in different teams pass flags in a private chat.', 'Dynamic flags, write-up checks'],
            ['Multiple accounts', 'One group registers several teams, or one strong player solves for many.', 'One account per person, address and timing checks'],
            ['AI doing the work', 'A challenge is pasted into an assistant and the flag pasted back.', 'Challenge design, write-ups'],
            ['Outside help', 'Someone who is not in the team solves challenges for it.', 'Write-ups, short interviews for winners'],
            ['Attacking the platform', 'Brute-forcing flags, scraping, or trying to break the scoreboard.', 'Rate limits, isolation, clear rules'],
            ['Sabotage', 'Breaking a shared challenge so others cannot solve it.', 'An instance per team, quick resets'],
          ]} />
        ),
      },
      {
        id: 'dynamic', title: 'Dynamic flags: the strongest single measure', tint: true,
        body: (
          <>
            <p>With a normal (static) flag, every team that solves a challenge submits the same text, so a shared flag is impossible to tell from an honest solve.</p>
            <p>With <B>dynamic flags</B>, every team gets its own flag for the same challenge. If team B submits the flag that belongs to team A, the platform rejects it and you know exactly who shared with whom.</p>
            <p>In the CyberHx builder, dynamic flags can be switched on per category. They cost ${dyn.easy} per easy or medium challenge and ${dyn.hard} per hard or insane challenge.</p>
          </>
        ),
      },
      {
        id: 'before', title: 'Set up before the event',
        body: (
          <Bullets items={[
            'Publish rules that name flag sharing, multiple accounts and platform attacks, and say what the penalty is.',
            'State your AI policy clearly.',
            'Limit flag submissions per minute for each team.',
            'Use long random flags that cannot be guessed.',
            'Give teams their own instance for challenges that one team could break.',
            'Tell everyone that top teams must send write-ups. It deters cheating before it starts.',
          ]} />
        ),
      },
      {
        id: 'during', title: 'Watch during the event',
        body: (
          <Bullets items={[
            'Two teams solving the same challenges in the same order, minutes apart.',
            'A team with no activity that suddenly submits many hard flags.',
            'Several accounts from one address submitting for different teams.',
            'A hard challenge solved faster than your own testers managed.',
          ]} />
        ),
      },
      {
        id: 'after', title: 'Verify before you announce',
        body: (
          <>
            <Steps items={[
              'Freeze the results as provisional.',
              'Collect write-ups from the top teams within a fixed time, such as 24 hours.',
              'Read them. A real solver can describe dead ends and tools used; a copied solution reads thin.',
              'For large prizes or job offers, hold a short call and ask the team to walk through one solve.',
              'Remove teams that fail the check, then announce the final ranking.',
            ]} />
            <p>Be consistent and keep evidence. A copy of the <A to="/ctf-rules-template">rules template</A> covers all of this.</p>
          </>
        ),
      },
    ],
    faqTitle: 'Questions about fair play',
    faq: [
      { q: 'How do I prevent flag sharing in a CTF?', a: 'Use dynamic flags, so every team has a different flag for the same challenge, and require write-ups from the top teams. A shared flag then fails and identifies the teams involved.' },
      { q: 'What are dynamic flags?', a: 'Flags that are different for every team or player on the same challenge. They make a copied flag useless and traceable.' },
      { q: 'How do I detect cheating after the CTF?', a: 'Compare solve times and order between teams, check for several accounts from one address, and read the write-ups. Teams that cannot explain their own solves are the clearest case.' },
      { q: 'Should winners submit write-ups?', a: 'Yes. Asking the top teams for write-ups before confirming results is the cheapest and most effective check, and it also gives you content to publish.' },
      { q: 'What should the penalty for cheating be?', a: 'Disqualification of every team involved, stated in the rules before the event. Apply it the same way to everyone.' },
      { q: 'Does CyberHx support dynamic flags?', a: `Yes. Dynamic flags can be turned on per category in the builder: $${dyn.easy} per easy or medium challenge and $${dyn.hard} per hard or insane challenge.` },
    ],
    cta: { title: 'Make the scoreboard trustworthy', text: 'Add dynamic flags to your build, and run on a platform with rate limits and a team online during the event.', primary: { label: 'Open the CTF builder', to: '/host-your-ctf#build' }, secondary: { label: 'Challenges AI cannot solve', to: '/ai-proof-ctf-challenges' } },
  },

  /* ───────── rules template ───────── */
  {
    path: '/ctf-rules-template',
    kicker: 'CTF rules template',
    h1: <>A CTF rules template <span className="text-white/45">you can copy.</span></>,
    headline: 'CTF rules template: a complete rule set for your Capture The Flag event',
    title: 'CTF Rules Template: Copy-Ready Rules for Your CTF Event | CyberHx',
    description: 'A complete, copy-ready CTF rules template: eligibility, team size, flag format, scoring, what is not allowed, AI tools, hints, write-ups, prizes and disqualification. With notes on each rule.',
    keywords: 'ctf rules, ctf rules template, capture the flag rules, ctf rules and regulations, ctf competition rules, ctf guidelines, ctf code of conduct',
    lead: 'Clear rules prevent most disputes. Keep them to one page, publish them before registration opens, and pin them in your Discord. Below is a full rule set you can copy, followed by notes on the choices you need to make.',
    sections: [
      { id: 'template', title: 'The template', body: <><p>Replace the parts in square brackets.</p><Copy>{RULES}</Copy></> },
      {
        id: 'notes', title: 'Notes on the rules that cause arguments', tint: true,
        body: (
          <Bullets items={[
            <><B>Team size.</B> Two to four is common. Without a limit, large teams dominate and small teams leave.</>,
            <><B>Tie-break.</B> "First to reach the score" is the standard and needs no judgement from you.</>,
            <><B>AI tools.</B> Pick one policy and state it. If you allow them, the write-up rule keeps things honest.</>,
            <><B>Hints.</B> The words "to every team at the same time" protect you from claims of favouritism.</>,
            <><B>Write-ups.</B> This rule is your main anti-cheat tool. Give a clear deadline.</>,
            <><B>Prize eligibility.</B> If only students or only one country can win prizes, say so here, not after the event.</>,
            <><B>Final decision.</B> You need the right to disqualify without a long appeal process.</>,
          ]} />
        ),
      },
      {
        id: 'conduct', title: 'Add a short code of conduct',
        body: (
          <>
            <p>Rules cover the game. A code of conduct covers behaviour in your chat and at your venue. Three lines are enough:</p>
            <Bullets items={[
              'Be respectful to other players and to organisers.',
              'No harassment, hate speech or spam in any event channel.',
              'Organisers may remove anyone who breaks this, from the chat and from the event.',
            ]} />
          </>
        ),
      },
      {
        id: 'where', title: 'Where to publish the rules',
        body: (
          <>
            <Bullets items={[
              'On the registration page, with a tick box to accept them.',
              'On the CTF platform, as its own page.',
              'Pinned in the rules channel of your Discord.',
              'In the reminder email the day before.',
            ]} />
            <p>For the measures behind the rules, see <A to="/ctf-anti-cheat">how to stop cheating in a CTF</A>.</p>
          </>
        ),
      },
    ],
    faqTitle: 'Questions about CTF rules',
    faq: [
      { q: 'What rules should a CTF have?', a: 'Who can play, team size, start and end time, flag format, scoring and tie-break, what is forbidden, the AI policy, how hints work, the write-up requirement, prizes and the right to disqualify.' },
      { q: 'What is the usual team size in a CTF?', a: 'Two to four players is common for campus and beginner events. Some open CTFs allow larger or unlimited teams.' },
      { q: 'How are ties broken in a CTF?', a: 'The team that reached the score first ranks higher. Most platforms do this automatically.' },
      { q: 'Is sharing flags allowed in a CTF?', a: 'No. Sharing flags, solutions or hints between teams during the event is forbidden in almost every CTF and normally leads to disqualification.' },
      { q: 'Should the rules mention AI tools?', a: 'Yes. Say clearly whether AI assistants are allowed. Either policy can work, as long as players know it before the start.' },
      { q: 'Can I change the rules after publishing them?', a: 'Before the event, yes, if you announce the change to everyone. Avoid changing rules during the event unless something is broken.' },
    ],
    cta: { title: 'Rules ready. Now the platform.', text: `CyberHx hosts the CTF, supplies the challenges and stays online with you during the event. ${hostLine}`, primary: { label: 'Host your CTF with CyberHx', to: '/host-your-ctf' }, secondary: { label: 'The organiser checklist', to: '/ctf-checklist' } },
  },

  /* ───────── sponsorship ───────── */
  {
    path: '/ctf-sponsorship',
    kicker: 'CTF sponsorship',
    h1: <>How to get sponsors <span className="text-white/45">for your CTF.</span></>,
    headline: 'How to get sponsors for a CTF: who to ask, what to offer and an email template',
    title: 'How to Get Sponsors for a CTF: Proposal and Email Template | CyberHx',
    description: 'How to find sponsors for a Capture The Flag event: who to approach, what to ask for, what to offer in return, sponsorship tiers, a ready-to-send email and the mistakes that lose sponsors.',
    keywords: 'ctf sponsors, ctf sponsorship, how to get sponsors for ctf, ctf sponsorship proposal, ctf sponsorship email, hackathon sponsorship, ctf prizes',
    lead: 'A first CTF rarely gets cash, and it does not need to. Sponsors give products easily, and products make good prizes. This page covers who to ask, what to ask for, what you can honestly offer, and an email you can send today.',
    sections: [
      {
        id: 'who', title: 'Who to ask',
        body: (
          <Bullets items={[
            <><B>Companies that sponsored similar CTFs.</B> Look at the sponsor sections of last year's events. They already know what a CTF is.</>,
            <><B>Training and certification providers.</B> Course and exam vouchers cost them little and are worth a lot to students.</>,
            <><B>Security tool makers.</B> Licences and subscriptions as prizes.</>,
            <><B>Cloud and hosting providers.</B> Credits for your servers or for winners.</>,
            <><B>Local companies that hire security people.</B> A CTF is a recruiting channel for them.</>,
            <><B>Your own college or employer.</B> Venue, budget and official backing.</>,
            <><B>Merchandise and print shops.</B> T-shirts and stickers at cost in return for a logo.</>,
          ]} />
        ),
      },
      {
        id: 'ask', title: 'What to ask for',
        body: (
          <>
            <p>Ask for something specific and easy to approve. "Three exam vouchers for the top three teams" gets a yes more often than "any support you can give".</p>
            <Table head={['Level', 'Sponsor gives', 'Sponsor gets']} rows={[
              ['Prize partner', 'Vouchers, licences or merchandise for winners', 'Logo on the event page and prize announcement'],
              ['Infrastructure partner', 'Cloud credits or servers', 'Logo on the platform, "powered by" mention'],
              ['Main sponsor', 'Cash for prizes and costs', 'Top logo placement, a sponsored challenge, mentions in every email and post'],
              ['Hiring partner', 'Interviews or internships for top players', 'Access to the top teams and their write-ups, with the players\' consent'],
            ]} />
          </>
        ),
      },
      {
        id: 'offer', title: 'What you can honestly offer', tint: true,
        body: (
          <>
            <Bullets items={[
              'Logo on the registration page, the platform and the scoreboard.',
              'Mentions in emails to all registered players and in your social posts.',
              'A challenge named after the sponsor or built around their product.',
              'A short talk or message at the opening or closing.',
              'A report after the event: teams, countries or colleges, solves and reach.',
            ]} />
            <p>Use real numbers. If it is your first edition, say so and give your registration target. An honest small number earns more trust than an inflated one, and sponsors do check.</p>
          </>
        ),
      },
      { id: 'email', title: 'An email you can send', body: <><p>Keep it short. Replace the parts in square brackets.</p><Copy>{SPONSOR_EMAIL}</Copy></> },
      {
        id: 'when', title: 'Timing and follow-up',
        body: (
          <Steps items={[
            'Start six to eight weeks before the event. Approvals are slow.',
            'Send to a named person where you can, such as community, developer relations or university relations.',
            'Follow up once after five to seven days. One polite reminder is normal.',
            'Confirm in writing what each side will do.',
            'Deliver everything you promised, then send the report and a thank-you within a week of the event.',
          ]} />
        ),
      },
      {
        id: 'mistakes', title: 'Mistakes that lose sponsors',
        body: (
          <Bullets items={[
            'A long email with no clear ask.',
            'Inflated participant numbers.',
            'Asking one week before the event.',
            'Forgetting the logo or the mention you promised.',
            'No report afterwards. The sponsor will not return next year.',
          ]} />
        ),
      },
    ],
    faqTitle: 'Questions about sponsors and prizes',
    faq: [
      { q: 'How do I get sponsors for a CTF?', a: 'Start six to eight weeks ahead, approach companies that sponsored similar events, ask for something specific such as vouchers or licences, say exactly what they get in return, and send a report after the event.' },
      { q: 'What do sponsors get from a CTF?', a: 'Visibility with security students and professionals through logos and mentions, a recruiting channel to skilled players, and sometimes a challenge built around their product.' },
      { q: 'Can a CTF run without sponsors?', a: 'Yes. Prizes are optional. Certificates, a public ranking and published write-ups cost nothing and still motivate players.' },
      { q: 'Who sponsors CTF events?', a: 'Security companies, training and certification providers, tool makers, cloud providers, companies that hire security staff, and the organising college or employer.' },
      { q: 'Should I ask sponsors for cash or products?', a: 'For a first event, products. Vouchers, licences, credits and merchandise are easier for a company to approve and work well as prizes.' },
      { q: 'How much should the prize pool be?', a: 'There is no rule. Many campus CTFs run with sponsored vouchers and merchandise only. Spend first on a reliable platform and good challenges, because those decide whether players return.' },
    ],
    cta: { title: 'Spend the budget where players notice', text: `A reliable platform and tested challenges matter more than a big prize pool. ${hostLine}`, primary: { label: 'Host your CTF with CyberHx', to: '/host-your-ctf' }, secondary: { label: 'Run a low-cost CTF', to: '/low-cost-ctf' } },
  },

  /* ───────── college ───────── */
  {
    path: '/college-ctf',
    kicker: 'College CTF',
    h1: <>How to organize a CTF <span className="text-white/45">in your college.</span></>,
    headline: 'How to organize a CTF in your college or university',
    title: 'How to Organize a CTF in Your College or University | CyberHx',
    description: 'A guide for students and faculty: how to organize a Capture The Flag event in your college, club or tech fest. Approvals, team, budget, challenges for beginners, promotion and a 4-week plan.',
    keywords: 'college ctf, university ctf, campus ctf, organize ctf in college, ctf for students, tech fest ctf, cybersecurity club event, ctf for college fest',
    lead: `A CTF is the best event a cybersecurity club can run: students learn by doing, the department gets a visible result, and the club finds its next members. This guide is for students and faculty running one on campus, often for the first time and on a small budget. A complete campus CTF with CyberHx starts at $${beginner.usd}.`,
    sections: [
      {
        id: 'approval', title: 'Get approval first',
        body: (
          <>
            <p>Most campus events need a faculty coordinator and a signature from the department or the fest committee. Make it easy to say yes with a one-page note:</p>
            <Bullets items={[
              'What a CTF is, in two lines, and that it is legal and runs in a closed environment.',
              'Date, duration and whether it is online or in a lab.',
              'Who can take part and how many you expect.',
              'What students gain: practical skills, certificates, a ranking.',
              'What you need from the college: a lab or hall, network access, a small budget, permission to send emails.',
            ]} />
            <p>Mention the result the department can show afterwards: participation numbers, a winners list and a report.</p>
          </>
        ),
      },
      {
        id: 'team', title: 'Build a small team',
        body: (
          <Bullets items={[
            <><B>Faculty coordinator:</B> approvals and official communication.</>,
            <><B>Student lead:</B> the plan and the decisions.</>,
            <><B>Two or three technical volunteers:</B> challenges and support on the day.</>,
            <><B>One or two for promotion:</B> posters, class announcements, registrations.</>,
          ]} />
        ),
      },
      {
        id: 'format', title: 'Keep the format simple', tint: true,
        body: (
          <Bullets items={[
            'Jeopardy style, 6 to 8 hours, teams of two to four.',
            'Mostly easy and medium challenges. Many players will be seeing a CTF for the first time.',
            'Categories beginners enjoy: web, OSINT, crypto, forensics, steganography.',
            'A 30-minute intro session before the start: what a flag is, how to submit, which tools to install.',
            'Hints allowed, released to everyone at once.',
            'Online lets more students join. A lab adds energy. Doing both works well: play in the lab, allow remote teams.',
          ]} />
        ),
      },
      {
        id: 'budget', title: 'The budget',
        body: (
          <>
            <Table head={['Item', 'Typical choice for a campus CTF']} rows={[
              ['Platform and challenges', `CyberHx ${beginner.name} package, $${beginner.usd}: hosting for ${P.hosting.hours} hours, up to ${players} players, 25 challenges, easy to medium`],
              ['Hosting only', `$${P.hosting.usd}, if your club writes its own challenges`],
              ['Prizes', 'Sponsored vouchers and merchandise, or a small amount from the fest budget'],
              ['Certificates', 'Digital, for every player'],
              ['Venue and network', 'A college lab, at no cost'],
            ]} />
            <p>Colleges and student clubs get academic pricing on every CyberHx package. Colleges with student seats on CyberHx Academy also get hosted campus CTFs included, from 50 seats. See <A to="/universities">CyberHx for universities</A> and <A to="/low-cost-ctf">how to keep the cost low</A>.</p>
          </>
        ),
      },
      {
        id: 'plan', title: 'A four-week plan',
        body: (
          <Table head={['When', 'What']} rows={[
            ['Week 1', 'Approval, date, team, platform booked.'],
            ['Week 2', 'Registration open. Posters, class announcements, club and WhatsApp groups. Sponsors approached.'],
            ['Week 3', 'Challenges confirmed and tested. Rules published. Intro session planned.'],
            ['Week 4', 'Reminders, lab and network check, dry run, event day.'],
            ['After', 'Results, certificates, a report for the department, photos and write-ups shared.'],
          ]} />
        ),
      },
      {
        id: 'promote', title: 'Getting students to register',
        body: (
          <>
            <Bullets items={[
              'Ask teachers to announce it in class. It works better than any poster.',
              'Open it to all branches and years. Beginners make the numbers.',
              'Say clearly that no experience is needed and that everyone gets a certificate.',
              'Invite nearby colleges for an inter-college round.',
              'Use the event to recruit for your club.',
            ]} />
            <p>If your campus does not have a security community yet, the <A to="/ambassadors">CyberHx Campus Ambassador Program</A> helps students start one.</p>
          </>
        ),
      },
    ],
    faqTitle: 'Questions from students and faculty',
    faq: [
      { q: 'How do I organize a CTF in my college?', a: 'Get a faculty coordinator and approval, form a small team, choose a simple Jeopardy format of 6 to 8 hours, book a platform with beginner-friendly challenges, promote it in classes and clubs, and send certificates and a report afterwards.' },
      { q: 'How much does a college CTF cost?', a: `With CyberHx, a complete campus CTF with hosting for ${P.hosting.hours} hours and 25 challenges is $${beginner.usd}, before the academic discount. Hosting alone is $${P.hosting.usd}.` },
      { q: 'Can first-year students take part?', a: 'Yes. Use mostly easy challenges, allow hints, and run a short intro session before the start.' },
      { q: 'Do we need a computer lab?', a: 'No. A CTF can be fully online, with students playing from their own laptops. A lab adds atmosphere and makes support easier.' },
      { q: 'Do participants get certificates?', a: 'Yes. CyberHx packages include certificates for players, and the campus packages include a report for your department.' },
      { q: 'Can we run it as part of our tech fest?', a: 'Yes. A 6 to 8-hour Jeopardy CTF fits a fest schedule well, and an inter-college round brings in outside teams.' },
      { q: 'How early do we need to book?', a: `At least ${booking.leadDays.prebuilt} days before the event for a ready-made package, and ${booking.leadDays.custom} days if you want custom challenges.` },
    ],
    cta: { title: 'Your first campus CTF, built and run for you', text: `Hosting, 25 beginner-friendly challenges, certificates and a report for your department, from $${beginner.usd}. Academic pricing applies.`, primary: { label: 'Book a Campus CTF', to: '/host-your-ctf#packages' }, secondary: { label: 'CyberHx for universities', to: '/universities' } },
  },

  /* ───────── corporate ───────── */
  {
    path: '/corporate-ctf',
    kicker: 'CTF for companies',
    h1: <>CTFs for companies: <span className="text-white/45">train your team, hire by skill.</span></>,
    headline: 'CTF for companies: team training, security awareness and hiring CTFs',
    title: 'Corporate CTF: Team Training and Hiring CTFs for Companies | CyberHx',
    description: 'How companies use Capture The Flag events: hands-on training for security teams, security awareness for developers, and hiring CTFs that produce a ranked shortlist. Formats, planning and prices.',
    keywords: 'corporate ctf, ctf for companies, hiring ctf, internal ctf, ctf for employees, security team training ctf, recruitment ctf, ctf team building',
    lead: `A CTF shows what people can do, which a slide deck or a CV cannot. Companies run them for three reasons: to train security teams, to make developers think like attackers, and to hire by skill. A private team CTF with CyberHx starts at $${beginner.usd} and can be ready in a week.`,
    sections: [
      {
        id: 'uses', title: 'Three ways companies use a CTF',
        body: (
          <Table head={['Goal', 'Who plays', 'What you get']} rows={[
            ['Team training', 'Your security team: SOC, pentest, incident response', 'Hands-on practice, and a view of strengths and gaps by category'],
            ['Security awareness', 'Developers, DevOps and IT staff', 'Engineers who have exploited the bugs they are asked to prevent'],
            ['Hiring', 'Candidates, students, the open community', 'A ranked shortlist with write-ups that show how each person thinks'],
          ]} />
        ),
      },
      {
        id: 'training', title: 'A training CTF for your team',
        body: (
          <Bullets items={[
            'Pick categories that match the job: web and Boot2Root for pentesters, forensics for SOC and incident response.',
            'Play in small teams so people teach each other.',
            'Keep it to one working day, or run it across a week with a few challenges a day.',
            'Hold a debrief: walk through the solutions and note what the team struggled with.',
            'Repeat every quarter to see progress.',
          ]} />
        ),
      },
      {
        id: 'hiring', title: 'A hiring CTF', tint: true,
        body: (
          <>
            <p>A hiring CTF replaces the first screening round. Candidates solve challenges under your brand, and you interview only the people who performed.</p>
            <Bullets items={[
              'Individual play, so each result belongs to one person.',
              'Challenges close to the real work of the role.',
              'Write-ups required. They show reasoning and communication as well as the answer.',
              'Challenges that AI tools cannot solve for the candidate, or the shortlist is worthless.',
              'Clear terms: what candidates win, and how their data is used.',
            ]} />
            <p>The CyberHx Hiring CTF (${pro.usd}) includes 40 medium to hard challenges with the chained challenge, your branding on the platform, our team live during the event, and a ranked shortlist of candidates with their write-ups. Challenges can also be built around your role. See <A to="/companies">CyberHx for companies</A>.</p>
          </>
        ),
      },
      {
        id: 'plan', title: 'What to decide before you book',
        body: (
          <Steps items={[
            'The goal: training, awareness or hiring. Do not mix them in one event.',
            'Who plays, how many, and solo or in teams.',
            'The skill level, honestly. A CTF that is too hard teaches nobody.',
            'Date and length, inside working hours for internal events.',
            'Private or public, and whose branding is on it.',
            'What happens afterwards: debrief, report, interviews.',
          ]} />
        ),
      },
      {
        id: 'price', title: 'What it costs',
        body: (
          <>
            <Table head={['Option', 'Includes', 'Price']} rows={[
              ['Team CTF', `Hosting for ${P.hosting.hours} hours, up to ${players} players, 25 challenges, live scoreboard and certificates, your name and logo`, `$${beginner.usd} per event`],
              ['Hiring CTF', '40 challenges with the chained challenge, your branding, ranked shortlist with write-ups, our team live', `$${pro.usd} per event`],
              ['Build your own', `Hosting, then challenges by category and difficulty from $${cheapest} each`, `From $${P.hosting.usd}`],
            ]} />
            <p>If there is any downtime from our side during your event, you get 100% of your money back. Full details are on the <A to="/pricing">pricing page</A>.</p>
          </>
        ),
      },
    ],
    faqTitle: 'Questions companies ask',
    faq: [
      { q: 'What is a corporate CTF?', a: 'A Capture The Flag event run by a company for its own staff or for candidates. It is used for hands-on security training, security awareness among engineers, or hiring.' },
      { q: 'How does a hiring CTF work?', a: 'Candidates solve security challenges on a branded platform, usually alone and within a fixed time. The company gets a ranking and the candidates\' write-ups, and interviews the top performers.' },
      { q: 'Can non-security employees take part?', a: 'Yes. Developers, DevOps and IT staff benefit from an easier CTF focused on web and common misconfigurations. It builds awareness better than a presentation.' },
      { q: 'How long does a corporate CTF take to set up?', a: `A private team CTF with ready-made challenges needs about a week. Allow ${booking.leadDays.custom} days if you want challenges built around your role or product.` },
      { q: 'Can the CTF carry our branding?', a: 'Yes. Your name and logo are on the event, and the Hiring CTF puts your branding on the platform.' },
      { q: 'How do we stop candidates using AI or sharing answers?', a: 'Our challenges are built so AI tools cannot solve them for the candidate, dynamic flags give each participant a different flag, and write-ups show who understood their own solution.' },
      { q: 'What does a corporate CTF cost?', a: `A Team CTF is $${beginner.usd} per event and a Hiring CTF is $${pro.usd} per event. You can also build your own from $${P.hosting.usd} hosting plus challenges.` },
    ],
    cta: { title: 'Find out what your people can really do', text: `A private Team CTF from $${beginner.usd}, or a Hiring CTF with a ranked shortlist for $${pro.usd}.`, primary: { label: 'Plan a company CTF', to: '/companies' }, secondary: { label: 'See the packages', to: '/host-your-ctf#packages' } },
  },
];

function GuideView({ g }: { g: Guide }) {
  return (
    <div className="min-h-screen bg-ink text-white">
      <Seo title={g.title} description={g.description} path={g.path} type="article" keywords={g.keywords} jsonLd={[articleLd(g.headline, g.description, g.path), faqLd(g.faq), crumbLd(g.kicker, g.path)]} />
      <Hero kicker={g.kicker} title={g.h1} lead={g.lead}>
        <ol className="mt-10 grid gap-x-8 gap-y-2 text-[15px] text-white/60 sm:grid-cols-2">
          {g.sections.map((s, i) => (
            <li key={s.id}><a href={`#${s.id}`} className="hover:text-lime"><span className="tabular-nums text-white/35">{String(i + 1).padStart(2, '0')}</span> {s.title}</a></li>
          ))}
        </ol>
      </Hero>
      {g.sections.map((s) =>
        s.tint ? (
          <div key={s.id} className="border-y border-white/[0.06] bg-[#070b15]"><Block id={s.id} title={s.title}>{s.body}</Block></div>
        ) : (
          <Block key={s.id} id={s.id} title={s.title}>{s.body}</Block>
        ),
      )}
      <FaqList title={g.faqTitle} faq={g.faq} />
      <MoreGuides current={g.path} />
      <Cta {...g.cta} />
    </div>
  );
}

/** The guide at `path` (each guide has its own route in App.tsx, so each gets its own prerendered page). */
export function GuideByPath({ path }: { path: string }) {
  const g = GUIDES.find((x) => x.path === path);
  return g ? <GuideView g={g} /> : null;
}

/* ───────── /guides: the hub ───────── */

export function GuidesHubPage() {
  const description = 'Free guides for CTF organisers: how to organize a Capture The Flag event, formats, challenge categories, rules template, anti-cheat, sponsors, college and corporate CTFs, and costs.';
  const listLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'CTF organiser guides',
    itemListElement: CTF_GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.label, url: `https://cyberhx.com${g.path}` })),
  };
  return (
    <div className="min-h-screen bg-ink text-white">
      <Seo title="CTF Organiser Guides: Plan, Run and Fund a CTF | CyberHx" description={description} path="/guides" keywords="ctf guides, ctf organizer guide, how to run a ctf, ctf event planning, capture the flag guides" jsonLd={[listLd]} />
      <section className="border-b border-white/[0.06] pb-14 pt-28 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl leading-[1.05] sm:text-6xl">Guides for CTF organisers</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/65 sm:text-xl sm:leading-9">Everything we have learned from running Capture The Flag events for universities, companies and an international community, written down so you can run yours.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
        <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {CTF_GUIDES.map((g) => (
            <li key={g.path}>
              <Link to={g.path} className="group flex items-center justify-between gap-6 py-6">
                <span><span className="font-display block text-2xl text-white group-hover:text-lime sm:text-3xl">{g.label}</span><span className="mt-2 block text-[16px] leading-7 text-white/55">{g.blurb}</span></span>
                <ArrowRight size={20} className="shrink-0 text-lime transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta title="Ready to run one?" text={hostLine} primary={{ label: 'Host your CTF with CyberHx', to: '/host-your-ctf' }} secondary={{ label: 'See pricing', to: '/pricing' }} />
    </div>
  );
}
