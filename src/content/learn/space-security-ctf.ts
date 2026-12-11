import type { LearnGuide } from './types';

const guide: LearnGuide = {
  path: '/space-security-ctf',
  metaTitle: 'Space Security CTF: A Beginner\'s Guide to Satellite CTFs',
  description:
    'What is a space security CTF? Learn the challenge types, the skills to build first and how to join Null Origin: Beyond the Earth, a free space CTF.',
  keywords: [
    'space security CTF',
    'space CTF',
    'satellite CTF',
    'satellite hacking CTF',
    'space cybersecurity',
    'space security',
    'satellite cybersecurity',
    'space cybersecurity competition',
    'space security CTF for beginners',
    'Null Origin Beyond the Earth',
  ],
  h1: 'Space security CTF: what it is and how to start',
  lead:
    'A space security CTF is a Capture The Flag contest about satellites, ground stations and their data. It is a safe, legal way to learn space cybersecurity, because everything runs in a setup built for practice.',
  updated: '2026-12-11',
  facts: [
    ['Challenge topics', 'Satellites, ground stations, navigation, telemetry'],
    ['CyberHx space CTF', 'Null Origin: Beyond the Earth'],
    ['Qualifier round', '27 February 2027, 04:30 to 16:30 UTC'],
    ['Entry', 'Free, teams of 1 to 4 players'],
  ],
  sections: [
    {
      id: 'what-is-space-security',
      title: 'What is space security?',
      blocks: [
        {
          type: 'p',
          text: '**Space security** means keeping space systems safe from harm. On this page, we mean the cyber side, also called **space cybersecurity** or **satellite cybersecurity**. It protects the computers, software, networks and data of space systems.',
        },
        {
          type: 'p',
          text: 'A space system has three main parts, and security must cover all three.',
        },
        {
          type: 'table',
          head: ['Part', 'What it is', 'What security protects'],
          rows: [
            [
              'Satellites',
              'Machines that travel around Earth, with small computers, sensors and a radio.',
              'Their software, and who can control them',
            ],
            [
              'Ground stations',
              'Places on Earth with antennas and computers that send commands up and receive data back.',
              'The computers, networks and user accounts that run the mission',
            ],
            [
              'Links and data',
              'The radio connections between satellites and the ground, and the data they carry.',
              'Data that stays private, correct and on time',
            ],
          ],
        },
        {
          type: 'p',
          text: 'Security teams aim for three goals, called confidentiality, integrity and availability.',
        },
        {
          type: 'list',
          items: [
            '**Confidentiality:** only the right people can read the data.',
            '**Integrity:** data and commands stay correct and come only from the right people.',
            '**Availability:** the service keeps working when people need it.',
          ],
        },
      ],
    },
    {
      id: 'why-satellite-cybersecurity-matters',
      title: 'Why satellite cybersecurity matters in everyday life',
      blocks: [
        {
          type: 'p',
          text: 'You use satellites every day, even if you never see them.',
        },
        {
          type: 'list',
          items: [
            '**Navigation:** map apps on your phone use satellite navigation, such as GPS, to find where you are.',
            '**Weather:** weather satellites watch clouds and storms, so forecasters can warn people early.',
            '**Communication:** satellites carry TV and phone signals, including to ships at sea and to remote areas.',
            '**Internet:** satellite internet brings a connection to places that cables do not reach.',
          ],
        },
        {
          type: 'p',
          text: 'If someone broke into these systems, many people could be affected at once. That is why space security matters.',
        },
      ],
    },
    {
      id: 'what-is-a-space-security-ctf',
      title: 'What is a space security CTF?',
      blocks: [
        {
          type: 'p',
          text: 'A **CTF** (Capture The Flag) is a cybersecurity contest. You solve puzzles, called challenges, to find a secret piece of text called a **flag**. Each correct flag gives you points. [What is a CTF?](/what-is-a-ctf) explains the basics in more detail.',
        },
        {
          type: 'p',
          text: 'A **space security CTF** is a CTF built around space systems. It is a space cybersecurity competition with challenges about satellites, ground stations, navigation and telemetry. Some also include classic CTF categories, such as web and cryptography.',
        },
        {
          type: 'p',
          text: 'One well-known example is Hack-A-Sat. It is a Capture The Flag style hacking competition presented by the US Department of the Air Force.',
        },
        {
          type: 'p',
          text: 'A space security CTF is a safe and legal way to learn. The organisers build the targets for the game and give you permission to attack them. You build real skills without harming any real service.',
        },
        {
          type: 'p',
          text: 'If CTFs are new to you, read our guide on [how to start CTF](/how-to-start-ctf) first.',
        },
        {
          type: 'note',
          text: 'Practise only inside CTF and lab environments built for it. Never test real satellites, ground stations or radio systems. Use security tools and techniques only on systems you own, systems you have written permission to test, or practice labs and CTFs.',
        },
      ],
    },
    {
      id: 'challenge-types',
      title: 'Types of challenges in a space CTF',
      blocks: [
        {
          type: 'p',
          text: 'Every event is different, but these kinds of challenges are common. In a CTF, every file and system is made for the game.',
        },
        {
          type: 'table',
          head: ['Category', 'What it is about', 'Skills that help'],
          rows: [
            [
              'Satellite communication',
              'How satellites and the ground exchange messages, for example working out how a game message file is built.',
              'Data formats, simple radio ideas',
            ],
            [
              'Ground stations',
              'The computers and software on Earth that run a mission. Many tasks feel like normal web or server puzzles.',
              'Linux, networking, web basics',
            ],
            [
              'Navigation',
              'How position and time are worked out, for example from made-up position data.',
              'Careful reading, maps, basic maths',
            ],
            [
              'Telemetry',
              'Health reports a satellite sends down, such as temperature, power and position. You spot what is hidden or wrong.',
              'Reading logs, spotting patterns, scripting',
            ],
            [
              'Web',
              'Websites and web apps built with weak spots on purpose.',
              'How websites and browsers work',
            ],
            [
              'Cryptography',
              'Codes and ciphers. You find out how a message was hidden or locked.',
              'Cryptography basics, patience',
            ],
            [
              'Forensics',
              'Looking through files, disk copies or recorded network traffic to find clues.',
              'File types, Linux, good notes',
            ],
            [
              'OSINT',
              'Open-source intelligence: finding answers in public information, such as websites, maps and photos.',
              'Smart searching, checking facts',
            ],
            [
              'Pwn',
              'Finding a bug, or mistake, in a small program on the game server to get the flag.',
              'Linux, basic programming',
            ],
          ],
        },
        {
          type: 'p',
          text: 'The space categories sound new, but they rest on the same basics as any CTF. Good Linux, network and data skills help in most challenges.',
        },
        {
          type: 'p',
          text: 'Each category of Beyond the Earth has its own guide, with examples, free tools and how to start: [SATCOM, RF and SDR](/ctf-categories/satcom-rf-sdr), [orbital mechanics](/ctf-categories/orbital-mechanics), [GNSS](/ctf-categories/gnss), [PWN](/ctf-categories/pwn), [web exploitation](/ctf-categories/web-exploitation), [reverse engineering](/ctf-categories/reverse-engineering), [cryptography](/ctf-categories/cryptography), [forensics](/ctf-categories/forensics) and [OSINT](/ctf-categories/osint).',
        },
      ],
    },
    {
      id: 'skills-for-beginners',
      title: 'Space security CTF for beginners: skills to learn first',
      blocks: [
        {
          type: 'p',
          text: 'You do not need to be a space engineer. Build these basics one at a time.',
        },
        {
          type: 'list',
          items: [
            '**Linux basics:** moving between folders, reading files and using the terminal (a text window for giving the computer instructions).',
            '**Networking basics:** IP addresses (where a computer is on a network), ports (numbered doors for services) and packets (small pieces of data).',
            '**Data formats and logs:** how computers store data, and how to read hex (raw data shown as numbers and letters). Also practise reading logs, the records systems keep of events.',
            '**Cryptography basics:** encoding (changing the format, anyone can undo it), encryption (locking data with a secret key) and hashes (short fingerprints of data).',
            '**Forensics basics:** how file types are built, and metadata (data about a file, such as when a photo was taken).',
            '**A little scripting:** short Python programs that read a file, change data or repeat a boring task. Python is a beginner-friendly programming language.',
            '**Simple radio and signal ideas:** what a signal is, what frequency means and how a wave can carry data. Frequency is how many times a wave repeats each second.',
          ],
        },
        {
          type: 'p',
          text: 'Learn the radio ideas from courses and books. Practise the security skills only on your own computer, in CTFs, or in labs built for practice.',
        },
        {
          type: 'p',
          text: 'Our guide to [pentest tools](/pentest-tools) explains what common tools are for. In CTFs you will often meet Wireshark, which shows recorded network traffic, and Ghidra, which looks inside programs.',
        },
      ],
    },
    {
      id: 'how-to-prepare',
      title: 'How a team of 1 to 4 can prepare',
      blocks: [
        {
          type: 'p',
          text: 'In Null Origin: Beyond the Earth, a team can have 1 to 4 players. Before any space security CTF, agree who covers which categories.',
        },
        {
          type: 'table',
          head: ['Role', 'Categories to cover'],
          rows: [
            ['Systems player', 'Web, ground stations and pwn'],
            ['Data player', 'Forensics, telemetry and OSINT'],
            ['Codes and signals player', 'Cryptography, satellite communication and navigation'],
            ['Coordinator', 'Keeps shared notes, tracks open challenges and helps whoever is stuck'],
          ],
        },
        {
          type: 'p',
          text: 'In a smaller team, each person takes more than one role. Solo players can start with their strongest category.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Practise together.** Play a few beginner CTFs as a team before the event.',
            '**Read write-ups**, short reports on how someone solved a challenge. Start with [CTF write-ups](/blog/writeups) from past CyberHx CTFs.',
            '**Use legal labs.** [Pentest Lab practice targets](https://pentestlab.cyberhx.com/practice) lists well-known practice machines, built to be attacked, that you run yourself.',
            '**Set up early.** Install and test your tools a few days before the event.',
            '**Plan the day.** A 12-hour round is long. Take breaks, eat, drink water and swap challenges when someone is stuck.',
            '**Take notes as you go.** After the event, turn them into your own write-ups.',
          ],
        },
      ],
    },
    {
      id: 'beyond-the-earth',
      title: 'Null Origin: Beyond the Earth, the free CyberHx space CTF',
      blocks: [
        {
          type: 'p',
          text: '**Null Origin: Beyond the Earth** is the international online space security CTF run by CyberHx. It is free to play, and it is open to students and professionals from any country.',
        },
        {
          type: 'table',
          head: ['Detail', 'What to know'],
          rows: [
            ['Round', '12-hour qualifier round, online'],
            ['Date', 'Saturday 27 February 2027'],
            ['Time', '04:30 to 16:30 UTC (10:00 AM to 10:00 PM IST)'],
            ['Entry', 'Free to play'],
            ['Team size', '1 to 4 players'],
            ['Who can play', 'Students or professionals, from any country'],
            [
              'Challenges',
              '[SATCOM, RF & SDR](/ctf-categories/satcom-rf-sdr), [orbital mechanics](/ctf-categories/orbital-mechanics) and [GNSS](/ctf-categories/gnss), plus [pwn](/ctf-categories/pwn), [web exploitation](/ctf-categories/web-exploitation), [reverse engineering](/ctf-categories/reverse-engineering), [cryptography](/ctf-categories/cryptography), [forensics](/ctf-categories/forensics) and [OSINT](/ctf-categories/osint)',
            ],
            ['Boarding pass', 'Every player gets one, with a QR code'],
            ['Referrals', 'A referral link for each team, and a referral leaderboard'],
          ],
        },
        {
          type: 'p',
          text: 'CyberHx builds its CTF challenges so that AI tools cannot solve them for the player. They use:',
        },
        {
          type: 'list',
          items: [
            '**Live targets:** systems that run during the game.',
            '**Chained stages:** solving one step opens the next.',
            '**Custom logic:** puzzle rules made for that challenge.',
          ],
        },
        {
          type: 'p',
          text: 'CyberHx is a global cybersecurity community with 8,300+ learners and players from 90+ countries. It hosted Null Origin CTF 2026, an international CTF with 6,000+ players, without downtime.',
        },
        {
          type: 'p',
          text: 'To take part, register your team on the [Beyond the Earth](/beyond-the-earth) page.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Is a satellite CTF the same as a space CTF?',
      a: 'Mostly, yes. People use space CTF, satellite CTF and space security CTF for the same kind of contest. Each has puzzles about satellites, ground stations and their data, in a setup built for practice.',
    },
    {
      q: 'Is a satellite hacking CTF legal?',
      a: 'Yes, as long as you stay inside the CTF. The organisers build the targets for the game and give you permission to attack them. Never test real satellites, ground stations or radio systems, because doing that without permission can break the law.',
    },
    {
      q: 'What is the difference between space security and space cybersecurity?',
      a: 'Space cybersecurity protects the computers, software, networks and data of space systems. Space security is a wider term that can also cover physical safety in space, such as avoiding collisions. In CTFs, both terms usually mean the cyber side.',
    },
    {
      q: 'Do I need to know physics or radio to play a space CTF?',
      a: 'No. Basic computer skills and curiosity are enough to start. Null Origin: Beyond the Earth, for example, also has web, reverse engineering, cryptography, forensics, OSINT and pwn challenges. You can learn simple radio ideas, such as frequency, step by step.',
    },
    {
      q: 'How do I practise for a space cybersecurity competition?',
      a: 'Start with general CTF skills: Linux, networking, cryptography and forensics. Play beginner CTFs and read write-ups of past events to learn how players think. Practise only on your own computer, in CTFs, or in labs built for practice.',
    },
    {
      q: 'Can I play a space security CTF alone?',
      a: 'It depends on the event rules. In Null Origin: Beyond the Earth, a team can have 1 to 4 players, so you can play alone. Playing with friends helps you cover more categories in the same time.',
    },
    {
      q: 'Is Null Origin: Beyond the Earth free to play?',
      a: 'Yes. Null Origin: Beyond the Earth, the CyberHx space CTF, is free to play. Teams of 1 to 4 players from any country can join, both students and professionals. Register on the [Beyond the Earth](/beyond-the-earth) page.',
    },
    {
      q: 'When is the Beyond the Earth qualifier round?',
      a: 'The 12-hour qualifier round of Null Origin: Beyond the Earth is on Saturday 27 February 2027. It runs online from 04:30 to 16:30 UTC, which is 10:00 AM to 10:00 PM IST.',
    },
    {
      q: 'Can AI tools solve CyberHx CTF challenges for me?',
      a: 'No. CyberHx builds its CTF challenges so that AI tools cannot solve them for the player. The challenges use live targets, chained stages and custom logic, so you need your own skills and teamwork.',
    },
  ],
  cta: {
    title: 'Ready for your first space CTF?',
    text: 'Beyond the Earth is free, online and open to teams of 1 to 4 from any country. The 12-hour qualifier round is on Saturday 27 February 2027, 04:30 to 16:30 UTC.',
    primary: { label: 'Register for Beyond the Earth', href: '/beyond-the-earth' },
    secondary: { label: 'How to start CTF', href: '/how-to-start-ctf' },
  },
  sources: [
    {
      title: 'Hack-A-Sat | Air Force Research Laboratory',
      url: 'https://afresearchlab.com/hack-a-sat/',
    },
  ],
};

export default guide;
