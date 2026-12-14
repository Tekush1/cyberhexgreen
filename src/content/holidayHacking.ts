import type { CategoryPageData } from './categories/types';

/* /holiday-hacking-challenges: the free December cyber challenges of 2026 (TryHackMe Advent of Cyber and the SANS Holiday
   Hack Challenge), laid out like /bug-bounty-roadmap (src/pages/HolidayHackingPage.tsx). Trending topic picked 15 Dec 2026.
   Facts checked on the organizers' own pages on 15 Dec 2026 (see sources). Informational only: no walkthroughs or answers
   for challenges that are still running. Update the year, dates and facts each December.
   Keywords: "advent of cyber 2026", "sans holiday hack challenge 2026", "free cybersecurity challenges december",
   "christmas ctf", "holiday ctf", "advent of cyber vs holiday hack". */

const page: CategoryPageData = {
  slug: 'holiday-hacking-challenges',
  metaTitle: 'Advent of Cyber 2026 vs SANS Holiday Hack: Free December CTFs',
  description:
    'Two free cyber challenges this December: TryHackMe Advent of Cyber 2026 (1 to 24 Dec) and the SANS Holiday Hack Challenge (until 5 Jan 2027). Dates, prizes, how to join.',
  keywords: [
    'advent of cyber 2026',
    'tryhackme advent of cyber 2026',
    'sans holiday hack challenge 2026',
    'holiday hack challenge 2026',
    'the pyramid on the ice',
    'advent of cyber vs holiday hack challenge',
    'free cybersecurity challenges december 2026',
    'christmas ctf 2026',
    'holiday ctf',
    'december ctf',
    'free ctf for beginners',
  ],
  h1: 'Free holiday hacking challenges in December 2026',
  lead:
    'Two free cyber security events run this December: **TryHackMe Advent of Cyber 2026**, with a new beginner challenge every day from 1 to 24 December, and the **SANS Holiday Hack Challenge 2026**, a hacking game open until 5 January 2027. Here are the dates, prizes, how to join each one and which to pick.',
  updated: '2026-12-15',
  facts: [
    ['Advent of Cyber', '1 to 24 Dec, 4 PM GMT daily'],
    ['Holiday Hack', 'Open until 5 Jan 2027'],
    ['Cost', 'Both free'],
    ['Level', 'Beginners welcome in both'],
  ],
  sections: [
    {
      id: 'at-a-glance',
      title: 'The two events at a glance',
      blocks: [
        {
          type: 'table',
          head: ['', 'Advent of Cyber 2026', 'SANS Holiday Hack Challenge 2026'],
          rows: [
            ['Run by', 'TryHackMe', 'SANS Institute'],
            ['Dates', '1 to 24 December 2026, a new room every day at 4 PM GMT (9:30 PM IST)', 'Opened 18 November 2026; contest open until 5 January 2027'],
            ['Format', '24 guided rooms in your browser, one a day', 'A story-driven game with six mini-games you can play or hack, plus Grand Challenges'],
            ['Cost', 'Free', 'Free'],
            ['Who it suits', 'Newcomers; no experience needed', 'Everyone, from newcomers to experienced practitioners'],
            ['Prizes', 'Completing challenges gives entries to prizes worth over USD 200,000', 'SANS course, cyber range subscription, Summit pass and more, judged in award categories'],
          ],
        },
      ],
    },
    {
      id: 'advent-of-cyber-2026',
      title: 'TryHackMe Advent of Cyber 2026',
      blocks: [
        { type: 'p', text: 'Advent of Cyber is TryHackMe\'s yearly holiday event. The 2026 edition, **"127.0.0.1 Alone"**, follows McSkidy in the town of Wareville. A new hands-on room opens every day from **1 to 24 December 2026 at 4 PM GMT** (9:30 PM in India), and everything runs in the browser, with nothing to install.' },
        { type: 'p', text: 'The rooms are made for newcomers. Early days cover computer and password basics, phishing and basic Linux; later ones move to web security, defensive investigation, digital forensics and offensive security concepts. You can play alone or create or join a team and follow each other\'s progress.' },
        { type: 'p', text: 'Completing challenges earns entries to prizes that TryHackMe values at **over USD 200,000**. Room completions also count towards a cyber classroom TryHackMe will fund for MiDO Academy after December. The official rules decide who wins what, so read them on the event page.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open the official page, [tryhackme.com/adventofcyber26](https://tryhackme.com/adventofcyber26).',
            'Sign up for a free TryHackMe account, or log in.',
            'Open the first room once it goes live.',
            'Optionally create or join a team.',
            'Come back each day at 4 PM GMT for the next room.',
          ],
        },
      ],
    },
    {
      id: 'sans-holiday-hack-challenge-2026',
      title: 'SANS Holiday Hack Challenge 2026: The Pyramid on the Ice',
      blocks: [
        { type: 'p', text: 'The SANS Holiday Hack Challenge is in its **23rd year** and draws **15,000 to 19,000 players** a year. The 2026 story, **"The Pyramid on the Ice"**, is about an ice pyramid rising beyond Santa\'s castle. It is free, fully online and open to anyone in the world.' },
        { type: 'p', text: 'The game has six mini-games, and each one can be played as a normal video game or by hacking the game itself. Skills covered include web and application security, cloud and infrastructure, binary and reverse engineering, networking and systems, AI/ML security, and browser and client-side exploitation. **Grand Challenges**, built with Microsoft and past champions, are the hardest part.' },
        { type: 'p', text: 'The contest runs from **18 November 2026 to 5 January 2027**, and winners are announced on **20 January 2027**. Award categories are Best Customer Report, Most Creative, Overall Winner and, new this year, **Best AI Orchestration** for players who use AI tools most cleverly. Prizes include a SANS OnDemand course, a SANS Skills Quest cyber range subscription, a SANS Summit pass and a CyberStudio course.' },
        { type: 'note', text: 'Past winners say that winning depends more on writing and explaining your work than on hacking alone, so keep notes from the start. Play at [sans.org/cyber-ranges/holiday-hack-challenge](https://www.sans.org/cyber-ranges/holiday-hack-challenge).' },
      ],
    },
    {
      id: 'which-to-play',
      title: 'Which one should you play?',
      blocks: [
        {
          type: 'list',
          items: [
            '**New to cyber security:** start with Advent of Cyber. Each day is one guided room, so it builds a habit in about an hour a day.',
            '**You already know the basics:** try the Holiday Hack Challenge. It is more open, its difficulty goes from warm-ups to Grand Challenges, and you can keep going until 5 January.',
            '**You have the time:** do both. Advent of Cyber on weekdays and Holiday Hack on weekends works well, and the two cover different skills.',
          ],
        },
      ],
    },
    {
      id: 'tips',
      title: 'Tips to get the most out of December',
      blocks: [
        {
          type: 'list',
          items: [
            'Keep notes as you go: the commands you tried, what failed and why. They turn into your write-up later.',
            'Do not post answers or walkthroughs while an event is still running. Publish your write-up after the deadline, so it helps others without spoiling the contest.',
            'Use each event\'s Discord for hints and questions.',
            'Practise only on the event\'s own targets and on platforms built for it. Testing systems you have no permission for is illegal.',
            'When December ends, keep the habit going with a real CTF (see below).',
          ],
        },
      ],
    },
    {
      id: 'after-december',
      title: 'After December: what to play next',
      blocks: [
        { type: 'p', text: 'Holiday events are a great first step. The next is a timed CTF against other teams. CyberHx runs **Null Origin: Beyond the Earth**, a free 12-hour online space security CTF on **Saturday 27 February 2027**, for teams of 1 to 4 from any country.' },
        { type: 'p', text: 'See every CTF CyberHx runs or sponsors on the [CTF calendar](/ctf-calendar), read [What is CTF?](/what-is-a-ctf) and [how to start CTF](/how-to-start-ctf), or practise web pentesting on the [CyberHx Pentest Lab](https://pentestlab.cyberhx.com).' },
      ],
    },
  ],
  inEvent:
    'Beyond the Earth is the next step after a December of practice: a free 12-hour online CTF on 27 February 2027, with space categories (SATCOM, RF and SDR, orbital mechanics, GNSS) alongside web, crypto, forensics and more.',
  faq: [
    { q: 'When does Advent of Cyber 2026 start and end?', a: 'TryHackMe Advent of Cyber 2026 runs from 1 to 24 December 2026, with a new room every day at 4 PM GMT (9:30 PM IST).' },
    { q: 'Is Advent of Cyber 2026 free?', a: 'Yes. It is free to join with a TryHackMe account, and it runs in the browser with nothing to install.' },
    { q: 'What are the Advent of Cyber 2026 prizes?', a: 'TryHackMe says completing challenges earns entries to prizes worth over USD 200,000. The official rules on the event page decide who wins.' },
    { q: 'When is the SANS Holiday Hack Challenge 2026 deadline?', a: 'The 2026 Holiday Hack Challenge, "The Pyramid on the Ice", opened on 18 November 2026 and the contest is open until 5 January 2027. Winners are announced on 20 January 2027.' },
    { q: 'Is the SANS Holiday Hack Challenge free?', a: 'Yes. It is a free, fully online game that anyone in the world can play.' },
    { q: 'Advent of Cyber or Holiday Hack Challenge: which is better for beginners?', a: 'Advent of Cyber is the easier start because each day is one guided room. The Holiday Hack Challenge also welcomes beginners but is more open and goes up to very hard Grand Challenges.' },
    { q: 'Can I join Advent of Cyber late?', a: 'Yes. You can sign up and start on any day in December. Check the event page and its rules for which completions count towards prizes.' },
    { q: 'What should I play after December?', a: 'A timed CTF. CyberHx runs Null Origin: Beyond the Earth, a free 12-hour online CTF on 27 February 2027 for teams of 1 to 4 from any country.' },
  ],
  sources: [
    { title: 'TryHackMe: Advent of Cyber 2026 (official page)', url: 'https://tryhackme.com/adventofcyber26' },
    { title: 'TryHackMe blog: Advent of Cyber 2026, what to expect and how to join (28 Nov 2026)', url: 'https://tryhackme.com/resources/blog/advent-of-cyber-2026-what-to-expect-and-how-to-join' },
    { title: 'SANS Institute: SANS Holiday Hack Challenge opens today (18 Nov 2026)', url: 'https://www.sans.org/press/announcements/sans-holiday-hack-challenge-opens-today' },
    { title: 'SANS Holiday Hack Challenge (event page)', url: 'https://www.sans.org/cyber-ranges/holiday-hack-challenge' },
    { title: 'CIS podcast, episode 217: SANS Holiday Hack Challenge, more than a CTF', url: 'https://www.cisecurity.org/insights/podcast/episode-217-sans-holiday-hack-challenge-more-than-a-ctf' },
  ],
};

export default page;
