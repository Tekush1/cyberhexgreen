import type { CategoryPageData } from './categories/types';
import { categoryPath } from '../data/ctfCategoryList';
import { DISCORD_URL } from '../data/community';

/* /what-is-a-ctf: the beginner's guide to Capture the Flag, laid out like the category pages (src/pages/WhatIsCtfPage.tsx).
   Same rules as src/content/categories: simple English, concepts only (no commands or attack steps), no invented numbers,
   every fact checkable in the sources list. The how-to-start detail lives on /how-to-start-ctf, the formats on /ctf-formats:
   this page explains what a CTF is and links there, so the pages don't compete for the same searches. */

const cat = (slug: string, label: string) => `[${label}](${categoryPath(slug)})`;

const page: CategoryPageData = {
  slug: 'what-is-a-ctf',
  // Matched to what people search (Google suggestions, Dec 2026): "what is ctf in cyber security", "ctf full form",
  // "ctf meaning", "capture the flag cyber security", "ctf competition", "ctf challenge", "ctf examples".
  metaTitle: 'CTF Full Form & Meaning in Cyber Security (Capture the Flag)',
  description:
    'CTF full form: Capture the Flag. What CTF means in cyber security, how a CTF competition works, its types and categories, real examples and how to play your first one.',
  keywords: [
    'what is ctf in cyber security',
    'what is ctf',
    'ctf full form',
    'ctf full form in cyber security',
    'ctf meaning',
    'ctf meaning in cyber security',
    'capture the flag cyber security',
    'ctf competition',
    'ctf challenge',
    'ctf examples',
    'types of ctf',
    'ctf for beginners',
  ],
  h1: 'What is CTF in cyber security?',
  lead:
    'CTF (**Capture the Flag**) in cyber security is a competition where you solve security challenges to find hidden pieces of text called flags. Each flag you submit earns points, and the team with the most points wins. This guide explains the meaning of CTF, how a CTF competition works, the types and categories, real examples and how to play your first one.',
  updated: '2026-12-11',
  facts: [
    ['CTF full form', 'Capture the Flag'],
    ['Who can play', 'Anyone, alone or in a team'],
    ['Usual length', 'A few hours to a few days'],
    ['Cost to play', 'Usually free'],
  ],
  sections: [
    {
      id: 'ctf-meaning',
      title: 'CTF meaning and full form',
      blocks: [
        {
          type: 'p',
          text: 'The full form of CTF is **Capture the Flag**. In cyber security, a CTF is a competition, played like a game, where players solve security challenges. Each challenge hides a **flag**: a secret piece of text such as CTF{y0u_f0und_1t}. You find it, submit it on the event website and get points. When time runs out, the player or team with the most points wins.',
        },
        {
          type: 'p',
          text: 'The name comes from the outdoor game in which two teams try to steal each other\'s flag. In the hacking version, the flag is text, and the place you take it from is a practice website, a file or a program built for the game.',
        },
        {
          type: 'p',
          text: 'A CTF is legal because every target is made to be attacked. You only work on what the organisers give you, inside the time and rules of the event. That makes it one of the safest ways to learn real security skills.',
        },
        {
          type: 'note',
          text: 'Using the same skills on websites, apps or networks you do not own, without written permission, is a crime in most countries. Keep them for CTFs, practice labs and work you are allowed to do.',
        },
      ],
    },
    {
      id: 'how-it-works',
      title: 'How a CTF competition works, step by step',
      blocks: [
        { type: 'figure', figure: 'flag-flow', caption: 'One challenge, from reading the task to points on the scoreboard.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'You register alone or as a team on the event website, before the start.',
            'At the start time, a board of challenges opens. Each one has a title, a short task, sometimes a file or a link, and a point value.',
            'You work on a challenge: read code, look inside a file, test a practice website or follow clues.',
            'When you solve it, you find the flag. You paste it into the flag box of that challenge.',
            'If the flag is right, your team gets the points and moves up the live scoreboard.',
            'When the clock stops, the scoreboard is final. Afterwards, players share how they solved each challenge in **write-ups**.',
          ],
        },
        {
          type: 'p',
          text: 'Most CTFs last from a few hours to two or three days. Many are online, so you can play from home; some finals are held in person.',
        },
      ],
    },
    {
      id: 'types',
      title: 'Types of CTF',
      blocks: [
        {
          type: 'p',
          text: '[CTFtime](https://ctftime.org/ctf-wtf/), the site that tracks CTF events around the world, names three common types: Jeopardy, Attack-Defence and mixed. You will also see King of the Hill and Boot2Root.',
        },
        {
          type: 'table',
          head: ['Type', 'How it works', 'Good for'],
          rows: [
            ['Jeopardy', 'A board of separate challenges, sorted by category. Harder challenges are worth more points.', 'Beginners, and most online CTFs'],
            ['Attack-Defence', 'Every team gets the same vulnerable services. You fix your own and attack the other teams, and score for both.', 'Experienced teams'],
            ['Mixed', 'Attack-Defence with extra Jeopardy-style tasks, or another combination.', 'Events that want both'],
            ['King of the Hill', 'Teams try to take control of the same machine, then hold it for as long as they can.', 'Fast, live competition'],
            ['Boot2Root', 'One full machine: get in, then reach the highest level of access (root).', 'Practice labs'],
          ],
        },
        { type: 'figure', figure: 'ctf-board', caption: 'A Jeopardy board: categories across the top, points down the side. Green tiles are solved.' },
        {
          type: 'p',
          text: 'Jeopardy is the most common type and the best one to start with. Our [CTF formats guide](/ctf-formats) compares all five in more detail.',
        },
      ],
    },
    {
      id: 'categories',
      title: 'CTF challenge categories',
      blocks: [
        {
          type: 'p',
          text: 'In a Jeopardy CTF, challenges are grouped into categories. Each one tests a different skill, so teams usually split the work by category. These are the nine categories of Beyond the Earth 2027, each with its own beginner guide:',
        },
        {
          type: 'table',
          head: ['Category', 'What you do'],
          rows: [
            [cat('web-exploitation', 'Web exploitation'), 'Find and exploit flaws in practice web applications.'],
            [cat('cryptography', 'Cryptography'), 'Break weak or misused encryption.'],
            [cat('forensics', 'Forensics'), 'Investigate files, logs, network captures and memory for evidence.'],
            [cat('osint', 'OSINT'), 'Use public information such as photos, maps and old web pages to answer questions.'],
            [cat('reverse-engineering', 'Reverse engineering'), 'Work out what a compiled program does without its source code.'],
            [cat('pwn', 'PWN'), 'Find memory bugs in a program and use them to take control of it.'],
            [cat('satcom-rf-sdr', 'SATCOM, RF & SDR'), 'Work with radio signals and satellite links: recordings, frequencies and decoding.'],
            [cat('orbital-mechanics', 'Orbital mechanics'), 'Work out how satellites move: orbits, positions and passes over the ground.'],
            [cat('gnss', 'GNSS'), 'Analyse satellite navigation data: positions, tracks and time.'],
          ],
        },
        {
          type: 'p',
          text: 'Many CTFs also have a **misc** category for puzzles that fit nowhere else, and **steganography**, where data is hidden inside images or sound. See [all CTF categories explained](/ctf-challenge-categories).',
        },
      ],
    },
    {
      id: 'examples',
      title: 'CTF challenge examples',
      blocks: [
        {
          type: 'p',
          text: 'These are the kind of easy challenges you might meet in your first CTF. Each one hides a flag, and each one teaches a single idea.',
        },
        {
          type: 'table',
          head: ['Category', 'Example challenge', 'What it teaches'],
          rows: [
            [cat('web-exploitation', 'Web'), 'A practice website says there is nothing to see. The flag is in a comment inside the page source.', 'A website sends more than you see on screen'],
            [cat('cryptography', 'Cryptography'), 'Every letter of a message is shifted three places along the alphabet (a Caesar cipher). Shift it back to read the flag.', 'How simple ciphers work, and why they are weak'],
            [cat('forensics', 'Forensics'), 'A photo whose hidden details (its metadata) contain the flag.', 'Files carry hidden information'],
            [cat('osint', 'OSINT'), 'A street photo. Signs and buildings tell you the city, and the city name is the flag.', 'Careful observation and searching'],
            [cat('reverse-engineering', 'Reverse engineering'), 'A small program asks for a password. Work out what it compares your input with.', 'How programs make decisions'],
            [cat('gnss', 'GNSS'), 'A GPS log of a trip. Draw it on a map and the route spells the flag.', 'How position data is stored'],
          ],
        },
        {
          type: 'p',
          text: 'Harder challenges chain several steps together, but the idea stays the same: find the hidden text and prove it.',
        },
      ],
    },
    {
      id: 'scoring',
      title: 'Flags, points and the scoreboard',
      blocks: [
        {
          type: 'list',
          items: [
            '**Flag format:** every event tells you its format, such as CTF{...} or flag{...}. Flags are usually case-sensitive, so copy them exactly.',
            '**Static points:** a challenge is worth the same for every team. Harder challenges are worth more.',
            '**Dynamic points:** a challenge loses value each time a team solves it, so easy challenges end up worth less than hard ones. Platforms such as [CTFd](https://docs.ctfd.io/docs/custom-challenges/dynamic-value) support this.',
            '**Hints:** some challenges have hints. On some platforms a hint is free; on others it costs points.',
            '**First blood:** the first team to solve a challenge.',
            '**Ties:** when two teams have the same score, the one that reached it first usually ranks higher.',
          ],
        },
        {
          type: 'note',
          text: 'Never share flags with other teams, and never guess flags by trying thousands of answers. Both break the rules of almost every CTF, and teams are removed for it.',
        },
      ],
    },
    {
      id: 'teams',
      title: 'Solo or in a team?',
      blocks: [
        {
          type: 'p',
          text: 'You can play many CTFs alone, but a team covers more categories. Each event sets its own team size; in Beyond the Earth, a team has 1 to 4 players.',
        },
        {
          type: 'list',
          items: [
            '**Split by category.** One person takes web, another crypto and forensics, and so on.',
            '**Talk all the time.** Teams usually talk on Discord or in a group chat during the event.',
            '**Keep shared notes.** Write down what you tried, so nobody repeats it.',
            '**Help each other when stuck.** A fresh pair of eyes often finds what you missed.',
          ],
        },
        { type: 'p', text: `No team yet? You can still play alone, or ask in the [CyberHx Discord](${DISCORD_URL}).` },
      ],
    },
    {
      id: 'skills',
      title: 'What you learn from CTFs',
      blocks: [
        {
          type: 'list',
          items: [
            'How websites, programs, networks and files break, and how to fix them.',
            'Linux and the command line, which most challenges need.',
            'Scripting, usually in Python, to automate boring steps.',
            'Searching and reading documentation quickly.',
            'Working under time pressure, as a team.',
            'Writing clear notes and write-ups, which is also how security reports are written.',
          ],
        },
        {
          type: 'p',
          text: 'These are the same skills used in jobs such as penetration testing, security analysis and incident response. CTF results and write-ups give you real work to show and talk about in interviews.',
        },
      ],
    },
    {
      id: 'ctf-vs',
      title: 'CTF vs hackathon, bug bounty and penetration testing',
      blocks: [
        {
          type: 'p',
          text: 'A **hackathon** is a different kind of event: teams build something new, such as an app, in a set time. A CTF is about security: you break practice systems to find flags. Some hackathons and tech fests add a CTF round, which is why the two get mixed up.',
        },
        { type: 'p', text: 'Bug bounties and penetration tests use the same hacking skills as a CTF, but the target and the rules are different. Want to move from CTFs to real programs? Follow our [bug bounty roadmap](/bug-bounty-roadmap).' },
        {
          type: 'table',
          head: ['Compare', 'CTF', 'Bug bounty', 'Penetration test'],
          rows: [
            ['Target', 'Practice systems built for the game', 'A company\'s real systems, inside its published scope', 'A client\'s real systems, under a contract'],
            ['Who can do it', 'Anyone who registers', 'Anyone who follows the program\'s rules', 'Testers hired with written permission'],
            ['Reward', 'Points, rank, sometimes prizes', 'Money for valid, new bugs', 'A salary or a fee'],
            ['Best for', 'Learning and competing', 'Finding real bugs for rewards', 'Professional security work'],
          ],
        },
        {
          type: 'p',
          text: 'Many people start with CTFs before bug bounties or a security job. If you are curious about the job side, see the [tools penetration testers use](/pentest-tools).',
        },
      ],
    },
    {
      id: 'start',
      title: 'How to start: your first CTF',
      blocks: [
        { type: 'p', text: 'You do not need to be an expert. This is enough for a first event:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Learn basic Linux commands. [OverTheWire Bandit](https://overthewire.org/wargames/bandit/) teaches them as a game.',
            'Learn a little Python: enough to read a file, change some text and send a web request.',
            'Solve free practice challenges on [CyberHx Academy](https://academy.cyberhx.com) or [CyLab Security Academy](https://cylabacademy.org/), the new home of picoCTF.',
            'Pick one category to start with. OSINT, forensics and web are friendly first choices.',
            'Join a live CTF and aim to solve one challenge. Afterwards, read the write-ups for the ones you could not solve: that is where most of the learning happens.',
          ],
        },
        {
          type: 'p',
          text: 'Our [step-by-step guide to starting CTF](/how-to-start-ctf) covers each step in detail, with more free practice sites.',
        },
      ],
    },
    {
      id: 'where-to-play',
      title: 'Where to find CTF events',
      blocks: [
        {
          type: 'list',
          items: [
            '[CTFtime](https://ctftime.org/event/list/upcoming) lists upcoming CTFs from around the world, with dates and formats.',
            'Universities and student clubs run CTFs, and some are open to everyone.',
            'Security conferences, such as DEF CON, hold CTFs during the event.',
            '[CyberHx events](/events) lists our own CTFs, including Beyond the Earth 2027, which is free to play.',
          ],
        },
      ],
    },
    {
      id: 'rules',
      title: 'CTF rules and ethics',
      blocks: [
        {
          type: 'list',
          items: [
            'Attack only the challenges: never the CTF platform, the scoreboard or other teams.',
            'Do not share flags, answers or hints with other teams during the event.',
            'Do not brute-force the flag box or flood the servers with traffic.',
            'Play with one account, in one team.',
            'Check the AI rule: some events allow AI assistants, some do not.',
            'Publish write-ups only after the event has ended.',
          ],
        },
        {
          type: 'p',
          text: 'Every event has its own rules page, so read it before you start. If you organise a CTF, you can start from our [CTF rules template](/ctf-rules-template).',
        },
      ],
    },
    {
      id: 'history',
      title: 'A short history of CTFs',
      blocks: [
        {
          type: 'p',
          text: 'The first CTF took place in 1996 at DEF CON, the hacker conference in Las Vegas. It was an attack-defence game: players went after a couple of servers, and judges ruled on which machines had been broken into.',
        },
        {
          type: 'p',
          text: 'DEF CON CTF is still the best-known CTF. [CTFtime](https://ctftime.org/ctf-wtf/) compares it to a World Cup for the CTF world.',
        },
        {
          type: 'p',
          text: 'Jeopardy-style CTFs, with separate challenges at every level, made it easier for beginners to join. In 2013, Carnegie Mellon University launched picoCTF, a free online CTF for school students that grew into one of the largest in the world. Today universities, companies, communities and conferences run CTFs all year round.',
        },
      ],
    },
    {
      id: 'glossary',
      title: 'CTF words you will hear',
      blocks: [
        {
          type: 'table',
          head: ['Word', 'Meaning'],
          rows: [
            ['Flag', 'The secret text that proves you solved a challenge'],
            ['Challenge', 'One task on the board, also called a task'],
            ['Scoreboard', 'The live ranking of teams by points'],
            ['First blood', 'The first solve of a challenge'],
            ['Write-up', 'An explanation of how a challenge was solved, shared after the event'],
            ['Qualifier', 'An early round; the top teams go on to the final'],
            ['Pwn', 'To take control of a program or a machine; also the name of the binary exploitation category'],
            ['Shell', 'Command-line access to a machine'],
            ['Root', 'The highest level of access on a Linux machine'],
            ['Misc', 'Challenges that do not fit any other category'],
            ['Dynamic scoring', 'Points that drop as more teams solve a challenge'],
          ],
        },
      ],
    },
  ],
  inEvent:
    'Null Origin: Beyond the Earth 2027 is the free space security CTF by CyberHx. The 12-hour qualifier is **online**, for teams of 1 to 4 from any country, with nine categories, from web and cryptography to satellites and GNSS. If it will be your first CTF, read the category guides below and aim to solve one challenge.',
  faq: [
    {
      q: 'What is CTF in cyber security?',
      a: 'CTF (Capture the Flag) in cyber security is a competition where you solve security challenges to find hidden pieces of text called flags. Each flag earns points, and the team with the most points wins.',
    },
    {
      q: 'What is the full form of CTF in cyber security?',
      a: 'The full form of CTF is Capture the Flag. The name comes from the outdoor game where teams try to take each other\'s flag; in cyber security, the flag is a secret piece of text.',
    },
    {
      q: 'What is a CTF challenge?',
      a: 'A CTF challenge is one task in a CTF competition, such as a practice website, a file or a small program with a flag hidden inside. Solving it reveals the flag, and the flag gives you points.',
    },
    {
      q: 'What does CTF mean in a hackathon?',
      a: 'At a hackathon or tech fest, CTF usually means a Capture the Flag round: a security contest where teams solve challenges to find flags, instead of building a project.',
    },
    {
      q: 'Is a CTF legal?',
      a: 'Yes. Every target in a CTF is built for the game, and you only attack what the organisers give you. Using the same skills on systems you do not own, without permission, is illegal.',
    },
    {
      q: 'Can a complete beginner play a CTF?',
      a: 'Yes. Most Jeopardy CTFs have easy challenges. Learn basic Linux, practise on free platforms, then join a live event and aim to solve one challenge.',
    },
    {
      q: 'What does a CTF flag look like?',
      a: 'A flag is a short piece of text in a set format, such as CTF{s0me_t3xt}. Each event tells you its format. You paste the flag into the challenge to get the points.',
    },
    {
      q: 'Do I need a team to play a CTF?',
      a: 'Not always. Many CTFs allow solo players, but a team of 2 to 4 covers more categories. In Beyond the Earth, a team has 1 to 4 players.',
    },
    {
      q: 'How long does a CTF last?',
      a: 'Usually from a few hours to two or three days. The Beyond the Earth 2027 qualifier lasts 12 hours.',
    },
    {
      q: 'Which programming language is best for CTFs?',
      a: 'Python is the usual choice, because small scripts are quick to write in it. For PWN and reverse engineering, being able to read C and a little assembly also helps.',
    },
    {
      q: 'Do CTFs help you get a job in cybersecurity?',
      a: 'They can. Results, rankings and write-ups show practical skills you can talk about in interviews, and some companies run or sponsor CTFs to meet skilled players.',
    },
    {
      q: 'Is Beyond the Earth a CTF?',
      a: 'Yes. Null Origin: Beyond the Earth 2027 is the free space security CTF by CyberHx. The 12-hour online qualifier is on Saturday 27 February 2027, 04:30 to 16:30 UTC, for teams of 1 to 4, and registration is free.',
    },
  ],
  sources: [
    { title: 'CTFtime: CTF? WTF? (what a CTF is, and its types)', url: 'https://ctftime.org/ctf-wtf/' },
    { title: 'CTFtime: Upcoming events', url: 'https://ctftime.org/event/list/upcoming' },
    { title: 'MIT Lincoln Laboratory: Can a game teach practical cyber security?', url: 'https://archive.ll.mit.edu/publications/labnotes/capturetheflag.html' },
    { title: 'Wikipedia: Capture the flag (cybersecurity)', url: 'https://en.wikipedia.org/wiki/Capture_the_flag_(cybersecurity)' },
    { title: 'CTFd docs: Dynamic value challenges', url: 'https://docs.ctfd.io/docs/custom-challenges/dynamic-value' },
    { title: 'CTFd docs: Free or paid hints', url: 'https://docs.ctfd.io/docs/challenges/hints' },
    { title: 'Carnegie Mellon University: picoCTF and accessible cybersecurity education', url: 'https://www.cmu.edu/news/stories/archives/2024/june/cmus-picoctf-seeks-to-make-cybersecurity-education-more-accessible' },
    { title: 'CyLab Security Academy', url: 'https://cylabacademy.org/' },
    { title: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/' },
  ],
};

export default page;
