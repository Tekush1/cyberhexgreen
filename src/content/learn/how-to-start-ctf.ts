import type { LearnGuide } from './types';

const guide: LearnGuide = {
  path: '/how-to-start-ctf',
  metaTitle: 'How to Start CTF: Capture The Flag for Beginners | CyberHx',
  description:
    'How to start CTF as a beginner: what Capture The Flag is, the formats and categories, an 8-step plan and free places to practise online.',
  keywords: [
    'how to start CTF',
    'how to start CTF as a beginner',
    'CTF for beginners',
    'capture the flag for beginners',
    'how to start capture the flag',
    'CTF challenges for beginners',
    'CTF practice for beginners',
    'free CTF for beginners',
    'online CTF for beginners',
    'how to get started in CTF',
  ],
  h1: 'How to Start CTF: A Simple Guide for Beginners',
  lead:
    'Here is how to start CTF (Capture The Flag) as a beginner: learn basic Linux and networking, practise one category on free platforms, then play a live event. You can play alone or in a team, and learn from how others solved each challenge.',
  updated: '2026-12-11',
  facts: [
    ['Best first format', 'Jeopardy'],
    ['Skills to begin', 'Linux, networking, a little Python'],
    ['Cost to practise', 'Free on many platforms'],
    ['Free CyberHx CTF', 'Beyond the Earth, 27 Feb 2027'],
  ],
  sections: [
    {
      id: 'what-is-a-ctf',
      title: 'What is a CTF? Capture the flag for beginners',
      blocks: [
        {
          type: 'p',
          text: 'A CTF (Capture The Flag) is a cybersecurity game. The organisers build puzzles and practice systems with security problems hidden inside. You solve them to score points.',
        },
        {
          type: 'p',
          text: 'Each solved challenge gives you a **flag**. A flag is a secret piece of text, often in a set format such as CTF{example_flag}. You submit it on the event website, and you get points if it is correct.',
        },
        {
          type: 'p',
          text: 'When time runs out, the player or team with the most points wins. CTFs are a safe, legal way to practise, because every target is built for the game.',
        },
        {
          type: 'p',
          text: 'For the full picture, with scoring, teams, rules and a glossary of CTF words, read [What is a CTF?](/what-is-a-ctf). The rest of this guide shows how to start CTF step by step, even with no experience.',
        },
      ],
    },
    {
      id: 'ctf-formats',
      title: 'CTF for beginners: the 3 main formats',
      blocks: [
        {
          type: 'p',
          text: 'A CTF format is the way the game is played. There are three main formats. Jeopardy is the most common, and it is the best place for beginners to start.',
        },
        {
          type: 'table',
          head: ['Format', 'How it works', 'Good for beginners?'],
          rows: [
            [
              'Jeopardy',
              'A board of separate challenges, sorted by category and points. You pick any challenge and solve it in any order.',
              'Yes. This is the best place to start.',
            ],
            [
              'Attack and Defense',
              'Every team gets the same services (programs running on a server). You protect your own copy and attack the copies of other teams.',
              'Later, after a few Jeopardy events.',
            ],
            [
              'King of the Hill',
              'All teams try to take control of the same machine and keep it. You score points for the time you hold it.',
              'Later, when you know Linux and networks well.',
            ],
          ],
        },
      ],
    },
    {
      id: 'ctf-categories',
      title: 'CTF challenges for beginners: the main categories',
      blocks: [
        {
          type: 'p',
          text: 'Jeopardy challenges are grouped into categories. Each category tests a different skill.',
        },
        {
          type: 'list',
          items: [
            '**Web:** a practice website or web app with a security mistake hidden in it. You learn how websites work and where they go wrong.',
            '**Cryptography (crypto):** the science of hiding messages with codes. You get a coded message and work out the original text.',
            '**Forensics:** looking for clues in digital files, such as saved network traffic or a damaged picture.',
            '**OSINT:** open-source intelligence means finding facts in public sources, such as maps, photos and public posts. You research only the subject the challenge gives you.',
            '**Reverse engineering:** you study a finished program without its source code (the instructions a person wrote) to understand what it does.',
            '**Pwn (binary exploitation):** you look for a bug in a program, often a memory bug, that makes it do something it should not.',
            '**Steganography (stego):** hiding a message inside another file, such as a picture or a sound file. You find the hidden data.',
            '**Misc (miscellaneous):** challenges that fit no other category, such as programming tasks, logic puzzles or text in odd formats.',
          ],
        },
        {
          type: 'p',
          text: 'Many beginners start with web, forensics, OSINT or cryptography, because the first challenges need less background. As you practise, you will meet many [tools beginners learn about](/pentest-tools).',
        },
        {
          type: 'note',
          text: '**Use your skills only where you are allowed.** Use security tools and techniques only on systems you own, systems you have written permission to test, or inside CTF and lab environments built for practice. Using them anywhere else can break the law.',
        },
      ],
    },
    {
      id: 'how-to-start-ctf',
      title: 'How to start CTF as a beginner: 8 steps',
      blocks: [
        {
          type: 'p',
          text: 'Here is how to start CTF, even if you have never solved a challenge. Take one step at a time.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Learn Linux and networking basics.** Linux is a free operating system that runs many servers and CTF challenges. Learn its terminal, the text window where you type instructions. Then learn IP addresses (a computer\'s address on a network), ports (numbered doors for services) and how web pages load.',
            '**Learn a little Python.** Python is a simple programming language. Learn enough to read a file, change text and repeat a task. Small scripts (short programs) save time in cryptography and misc challenges.',
            '**Pick one category first.** Choose one category, such as web or forensics, and stay with it for a few weeks. Going deep in one area teaches you how to think like a CTF player.',
            '**Practise on beginner-friendly platforms.** Solve easy challenges on free practice sites, at your own pace. Keep notes of every new idea, tool and mistake.',
            '**Read write-ups after you try.** A write-up is a step-by-step explanation of how someone solved a challenge. Try on your own first, then read the write-up to see what you missed.',
            '**Join or form a team.** Ask classmates, your college cyber club or an online community. In a team, each person can cover a different category, and you learn from each other.',
            '**Play your first live CTF.** Pick a beginner-friendly online event and read its rules. Set a small goal, such as solving one or two challenges.',
            '**Write your own write-up.** After the event, explain in simple words how you solved each challenge. Publish it only after the event ends, and only if the rules allow it.',
          ],
        },
      ],
    },
    {
      id: 'free-ctf-practice',
      title: 'Free CTF practice for beginners: where to practise online',
      blocks: [
        {
          type: 'p',
          text: 'You do not need to pay to practise. These well-known platforms say on their own websites that they are free. Details can change, so check each site.',
        },
        {
          type: 'table',
          head: ['Platform', 'What it is', 'Good first step'],
          rows: [
            [
              '[CyLab Security Academy](https://cylabacademy.org/)',
              "Carnegie Mellon University's free cybersecurity learning platform, formerly picoCTF.org. It has CTF challenges you solve at your own pace.",
              'The easiest practice challenges',
            ],
            [
              '[OverTheWire](https://overthewire.org/wargames/)',
              'Free wargames (practice games) hosted by the OverTheWire community. Its Bandit game is aimed at absolute beginners.',
              'Bandit, to learn Linux basics',
            ],
            [
              '[CTFlearn](https://ctflearn.com/)',
              'A practice site that says it is free and will always remain free. Challenges are sorted by category and by level, from easy to hard.',
              'Easy challenges in one category',
            ],
            [
              '[pwn.college](https://pwn.college/)',
              'A hands-on learning platform run by a team at Arizona State University, free for learners worldwide. Lessons come in a set order.',
              'The Start Here section',
            ],
            [
              '[CryptoHack](https://cryptohack.org/)',
              'A free platform for learning cryptography. Most challenges ask you to write a small solution, usually in Python.',
              'The introduction course',
            ],
          ],
        },
        {
          type: 'p',
          text: '**Find live events on CTFtime.** [CTFtime](https://ctftime.org/event/list/upcoming) lists upcoming CTF events. It also keeps past events and their write-ups.',
        },
        {
          type: 'p',
          text: "Each listing shows the date and time in UTC (world standard time), the format, and whether the event is online or on-site. Before you register, check the event's team size, rules and skill level.",
        },
      ],
    },
    {
      id: 'cyberhx-for-beginners',
      title: 'Free CTF for beginners on CyberHx',
      blocks: [
        {
          type: 'p',
          text: 'CyberHx is a global cybersecurity community with 8,300+ learners. Its players come from 90+ countries. It runs CTF competitions for players worldwide and trains people on the [CyberHx Pentest Lab](https://pentestlab.cyberhx.com).',
        },
        {
          type: 'p',
          text: "**Null Origin: Beyond the Earth** is CyberHx's international online space security CTF. It is free to play. Teams have 1 to 4 players, from any country, and both students and professionals can join.",
        },
        {
          type: 'list',
          items: [
            '**When:** the 12-hour qualifier round is on Saturday 27 February 2027, 04:30 to 16:30 UTC (10:00 AM to 10:00 PM IST).',
            '**Challenges:** satellite communication, ground stations, navigation and telemetry (status data from a spacecraft), plus web, cryptography, forensics, OSINT and pwn.',
            '**Extras:** every player gets a boarding pass with a QR code. Each team gets a referral link, and there is a referral leaderboard.',
            '**Register:** [Beyond the Earth](/beyond-the-earth). New to space topics? Read [what a space security CTF is](/space-security-ctf).',
          ],
        },
        {
          type: 'p',
          text: 'CyberHx CTF challenges are built so that AI tools cannot solve them for the player. They use live targets, chained stages (steps that depend on each other) and custom logic.',
        },
        {
          type: 'p',
          text: 'After you try, read the [CTF write-ups](/blog/writeups) of past CyberHx CTFs to see how the challenges were solved.',
        },
        {
          type: 'p',
          text: 'Want a structured path? [CAPT](/capt) (Certified Associate Penetration Tester) is the CyberHx certification for beginners on the Pentest Lab. Penetration testing means testing the security of a system with the owner\'s permission.',
        },
        {
          type: 'p',
          text: 'CAPT has 14 study modules with quizzes, 14 daily hands-on lab assessments, then a 6-hour final exam. It costs USD 149 for 1 year of access.',
        },
      ],
    },
    {
      id: 'beginner-mistakes',
      title: 'Common beginner mistakes and how to avoid them',
      blocks: [
        {
          type: 'p',
          text: 'Even with a good plan for how to start CTF, many beginners hit the same problems. Here is how to avoid them.',
        },
        {
          type: 'list',
          items: [
            '**Trying every category at once.** Learn one category well first. Add a second one later.',
            '**Reading the answer too early.** Give each challenge a real try before you open a write-up. If you are stuck, read only the first part, then try again.',
            '**Giving up after a hard event.** Low scores in your first events are normal. Count what you learned, not your rank.',
            '**Sharing flags during a live event.** This breaks CTF rules and can get your team removed.',
            '**Attacking things outside the game.** Only touch the targets the organisers give you. Do not attack the scoreboard or other players.',
            '**Letting AI tools do the thinking.** If a tool solves the challenge for you, you learn nothing.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'How to start capture the flag with no experience?',
      a: 'Learn basic Linux and networking first. Then solve easy challenges in one category, such as web or forensics, on a free practice platform. When you can solve a few, join a beginner-friendly live event.',
    },
    {
      q: 'How to get started in CTF as a student?',
      a: 'Start with free practice platforms and your college cyber club, if it has one. Ask friends to form a team. Null Origin: Beyond the Earth by CyberHx is free to play and open to students and professionals from any country.',
    },
    {
      q: 'Do I need coding to play CTF?',
      a: 'No, you can solve many easy challenges without coding. A little Python still helps, because small scripts save time in cryptography and misc challenges. Pwn and reverse engineering need more programming knowledge, so try them later.',
    },
    {
      q: 'How long does it take to get good at CTF?',
      a: 'There is no fixed time. You can try your first easy challenge on day one. Getting comfortable in one category takes steady practice over weeks or months, depending on your time and background.',
    },
    {
      q: 'Can I play CTF alone?',
      a: 'Yes. Many CTFs allow solo players, and practice platforms are made for learning on your own. A team helps because each member can cover a different category. For example, Null Origin: Beyond the Earth accepts teams of 1 to 4 players.',
    },
    {
      q: 'Is CTF good for a cybersecurity career?',
      a: 'CTFs build practical skills used in security work, such as problem solving. Your write-ups and results can show those skills to others. CTFs do not replace study or work experience, but they add to both.',
    },
    {
      q: 'What laptop do I need for CTF?',
      a: "Any laptop with a modern web browser is enough to start, because many challenges run on the platform's servers. Later, you may run Linux in a virtual machine (a computer inside your computer), which needs more memory. You do not need an expensive laptop.",
    },
    {
      q: 'Where can I find an online CTF for beginners?',
      a: 'CTFtime lists upcoming CTF events with their dates, formats and whether they are online. CyberHx runs CTF competitions for players worldwide, and Null Origin: Beyond the Earth is free to play.',
    },
    {
      q: 'Can I use AI tools in a CTF?',
      a: 'It depends on the event, so read its rules first. AI tools can explain an idea, but they cannot replace your own skills. CyberHx CTF challenges are built so that AI tools cannot solve them for the player.',
    },
  ],
  cta: {
    title: 'Ready for your first CTF?',
    text: "Now you know how to start CTF, so put it into practice. Play Null Origin: Beyond the Earth, CyberHx's free international online space security CTF, in a team of 1 to 4 players. The 12-hour qualifier round is on Saturday 27 February 2027.",
    primary: { label: 'Join Beyond the Earth (free)', href: '/beyond-the-earth' },
    secondary: { label: 'Read CTF write-ups', href: '/blog/writeups' },
  },
  sources: [
    { title: 'picoCTF.org is now CyLab Security Academy', url: 'https://picoctf.org/' },
    { title: 'CyLab Security Academy', url: 'https://cylabacademy.org/' },
    { title: 'CyLab Security Academy: About', url: 'https://cylabacademy.org/about.html' },
    { title: 'OverTheWire: Wargames', url: 'https://overthewire.org/wargames/' },
    { title: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/' },
    { title: 'OverTheWire: Rules', url: 'https://overthewire.org/rules/' },
    { title: 'CTFlearn: Support', url: 'https://ctflearn.com/support' },
    { title: 'CTFlearn: Challenges', url: 'https://ctflearn.com/challenge/1/browse' },
    { title: 'pwn.college', url: 'https://pwn.college/' },
    { title: 'CryptoHack: Frequently Asked Questions', url: 'https://cryptohack.org/faq/' },
    { title: 'CTFtime: Upcoming events', url: 'https://ctftime.org/event/list/upcoming' },
    { title: 'CTFtime: About', url: 'https://ctftime.org/about/' },
  ],
  howToSteps: [
    {
      name: 'Learn Linux and networking basics',
      text: 'Learn to use the Linux terminal, and learn how computers talk on a network: IP addresses, ports and how web pages load.',
    },
    {
      name: 'Learn a little Python',
      text: 'Learn enough Python to read a file, change text and repeat a task. Small scripts save time in many challenges.',
    },
    {
      name: 'Pick one category first',
      text: 'Choose one category, such as web or forensics, and stay with it for a few weeks before you add another.',
    },
    {
      name: 'Practise on beginner-friendly platforms',
      text: 'Solve easy challenges on free practice sites at your own pace, and keep notes of what you learn.',
    },
    {
      name: 'Read write-ups after you try',
      text: 'Try each challenge on your own first, then read a write-up to see how it was solved and what you missed.',
    },
    {
      name: 'Join or form a team',
      text: 'Team up with classmates, a college cyber club or an online community, so each person can cover a different category.',
    },
    {
      name: 'Play your first live CTF',
      text: 'Pick a beginner-friendly online event, read its rules and set a small goal, such as solving one or two challenges.',
    },
    {
      name: 'Write your own write-up',
      text: 'After the event, explain in simple words how you solved each challenge, and publish it only if the rules allow it.',
    },
  ],
};

export default guide;
