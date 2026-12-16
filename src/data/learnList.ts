/** The "Learn" guides for players and learners (src/content/learn), in the order the hub and footer show them.
 *  Small on purpose: the footer imports it, so it must not pull in the page text. */
export const LEARN_GUIDES: { path: string; label: string; blurb: string }[] = [
  { path: '/ctfd-alternatives', label: 'CTFd alternatives', blurb: 'Eight CTF platforms, hosted and open source, compared on price, dynamic flags, containers and scale.' },
  { path: '/holiday-hacking-challenges', label: 'Holiday hacking challenges 2026', blurb: 'Advent of Cyber and the SANS Holiday Hack Challenge: dates, prizes, how to join and which to play.' },
  { path: '/bug-bounty-roadmap', label: 'Bug bounty roadmap', blurb: 'How to start bug bounty: skills, free labs, the law in the US, UK, EU and India, platforms and your first report.' },
  { path: '/how-to-start-ctf', label: 'How to start CTF', blurb: 'A simple plan for your first Capture The Flag, step by step.' },
  { path: '/pentest-tools', label: 'Pentest tools', blurb: 'The main penetration testing tools, what each one is for, and where to practise.' },
  { path: '/mitre-attack-lab', label: 'MITRE ATT&CK lab', blurb: 'What MITRE ATT&CK is, its tactics and techniques, and how to practise with it.' },
  { path: '/capt-exam', label: 'CAPT exam', blurb: 'How the CAPT exam works: 14 daily labs, the 6-hour final exam and how to prepare.' },
  { path: '/space-security-ctf', label: 'Space security CTF', blurb: 'What space security is and how a space CTF works, explained simply.' },
  { path: '/penetration-testing-cost', label: 'Penetration testing cost', blurb: 'What a pentest costs, what changes the price, and what tools and training cost.' },
];
