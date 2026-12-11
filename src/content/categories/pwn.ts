import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'pwn',
  metaTitle: 'PWN CTF Challenges Explained: Binary Exploitation | CyberHx',
  description:
    'What is PWN in a CTF? Learn binary exploitation in simple words: memory bugs, protections, skills, free tools and safe places to practise.',
  keywords: [
    'PWN CTF',
    'binary exploitation',
    'pwn challenges',
    'binary exploitation for beginners',
    'buffer overflow CTF',
    'memory safety',
    'CTF categories',
    'Beyond the Earth PWN',
  ],
  h1: 'PWN challenges in CTFs, explained',
  lead:
    'PWN, also called binary exploitation, means finding a bug in a running program and using it to make the program do something it was never meant to do, such as reveal the flag.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Programs, memory and a challenge server'],
    ['Main skills', 'C, assembly basics, Linux, debugging'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-it',
      title: 'What is PWN?',
      blocks: [
        {
          type: 'p',
          text: 'The word comes from gamer slang for "own": to pwn a program is to take control of it. In a CTF you get a program, often written in C, and a server that runs it. Your job is to find a bug in how the program handles memory and use it to read the flag from the server.',
        },
        {
          type: 'p',
          text: 'This matters outside CTFs too. Microsoft has reported that about 70% of the vulnerabilities it assigns a CVE each year are memory safety issues, the same kind of bug that PWN challenges teach.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What a PWN challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'You get the program file, sometimes its source code, and an address to connect to. You study the program on your own computer, find the bug, then use it against the challenge server to get the flag. In Beyond the Earth, **every challenge is online**, so all you need is your own computer.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        { type: 'p', text: 'These are the bug types you will meet most:' },
        {
          type: 'table',
          head: ['Bug type', 'What goes wrong', 'Why it matters'],
          rows: [
            ['Buffer overflow', 'The program writes more data into a memory area than it can hold', 'The extra data can overwrite other values the program depends on'],
            ['Format string bug', 'User input is used as the format of a print function', 'It can leak or change values in memory'],
            ['Use after free', 'The program keeps using memory after giving it back', 'Another object can take that memory and confuse the program'],
            ['Integer overflow', 'A number grows too big and wraps around', 'Size checks can be fooled, which leads to other bugs'],
            ['Logic bug', 'The program trusts input it should check', 'You reach a function or a state you were not meant to'],
          ],
        },
      ],
    },
    {
      id: 'protections',
      title: 'The protections you will meet',
      blocks: [
        {
          type: 'p',
          text: 'Modern systems add protections that make memory bugs harder to use. Harder PWN challenges are about understanding them:',
        },
        {
          type: 'list',
          items: [
            '**Stack canary:** a secret value placed next to important data. If it changes, the program stops.',
            '**NX (no-execute):** memory that holds data cannot be run as code.',
            '**ASLR:** the system loads programs and libraries at random addresses each time they start.',
            '**PIE:** the program itself can also be loaded at a random address.',
            '**RELRO:** some of the program\'s internal tables are made read-only after it starts.',
          ],
        },
      ],
    },
    {
      id: 'skills',
      title: 'Skills to build first',
      blocks: [
        {
          type: 'list',
          items: [
            'C programming: pointers, arrays and how memory is laid out.',
            'Assembly basics for x86-64: registers, the stack and function calls.',
            'Linux: the command line, processes and files.',
            'Using a debugger to step through a program and watch its memory.',
            '**Python**, to talk to the challenge server and send exact bytes.',
          ],
        },
      ],
    },
    {
      id: 'levels',
      title: 'From easy to insane',
      blocks: [
        {
          type: 'table',
          head: ['Level', 'What it can look like'],
          rows: [
            ['Easy', 'Overflow a buffer to change a value next to it and unlock a hidden function.'],
            ['Medium', 'Take control of where the program goes next, with some protections turned on.'],
            ['Hard', 'Get around random memory layout and other protections by combining more than one bug.'],
            ['Insane', 'Heap bugs, sandbox escapes or challenges inside the operating system kernel.'],
          ],
        },
        { type: 'p', text: 'These are examples, not a fixed list. Every event designs its own challenges.' },
      ],
    },
    {
      id: 'tools',
      title: 'Free tools that help',
      blocks: [
        {
          type: 'table',
          head: ['Tool', 'What it does'],
          rows: [
            ['[GDB](https://www.sourceware.org/gdb/)', 'The GNU debugger. It runs a program step by step so you can watch its memory and registers.'],
            ['[pwndbg](https://github.com/pwndbg/pwndbg)', 'A free plug-in that makes GDB much easier to use for reverse engineering and exploit development.'],
            ['[pwntools](https://docs.pwntools.com/)', 'A Python library made for CTFs. It handles connecting to the challenge server and sending exact bytes.'],
            ['[Ghidra](https://github.com/NationalSecurityAgency/ghidra)', 'A free reverse engineering suite from the US NSA. It shows what a program does when you only have the compiled file.'],
          ],
        },
      ],
    },
    {
      id: 'start',
      title: 'How to start, step by step',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Learn C well enough to write small programs with pointers and arrays.',
            'Learn how the stack and function calls work in x86-64 assembly.',
            'Practise the Linux command line with the [OverTheWire Bandit](https://overthewire.org/wargames/bandit/) game.',
            'Work through the free modules on [pwn.college](https://pwn.college/), run by Arizona State University.',
            'Solve the binary exploitation problems in [picoCTF](https://picoctf.org/), now part of Carnegie Mellon\'s free CyLab Security Academy.',
            'After each challenge, read other players\' write-ups to learn new ideas.',
            'Play a CTF such as [Beyond the Earth](/beyond-the-earth).',
          ],
        },
      ],
    },
    {
      id: 'legal',
      title: 'Stay legal',
      blocks: [
        {
          type: 'note',
          text: 'Use these skills only on programs and servers that you own or that a CTF or lab gives you. **Attacking real systems without written permission is a crime in most countries.**',
        },
        { type: 'p', text: 'CTF servers are built to be attacked. Real servers are not, even when they look similar.' },
      ],
    },
  ],
  inEvent:
    'PWN is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What does PWN mean in a CTF?',
      a: 'PWN means binary exploitation: finding a memory bug in a program and using it to take control, usually to read the flag from the challenge server.',
    },
    {
      q: 'Is PWN hard for beginners?',
      a: 'It has a steeper start than web or crypto, because you need C, assembly and debugging first. Easy PWN challenges exist, and free courses such as pwn.college build the skills step by step.',
    },
    {
      q: 'Do I need to know assembly?',
      a: 'Yes, the basics. You need to read simple x86-64 assembly to understand what a program does and how its stack works. You do not need to write large programs in assembly.',
    },
    {
      q: 'What is a buffer overflow?',
      a: 'A bug where a program writes more data into a memory area than it can hold. The extra data spills over and can change other values the program relies on.',
    },
    {
      q: 'Is PWN legal?',
      a: 'Yes, in a CTF or a lab, where the programs are built to be attacked. Using the same skills on systems you do not own, without written permission, is illegal in most countries.',
    },
    {
      q: 'Is PWN part of Beyond the Earth?',
      a: 'Yes. PWN is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'A proactive approach to more secure code, Microsoft Security Response Center', url: 'https://www.microsoft.com/en-us/msrc/blog/2019/07/a-proactive-approach-to-more-secure-code' },
    { title: 'The urgent need for memory safety in software products, CISA', url: 'https://www.cisa.gov/news-events/news/urgent-need-memory-safety-software-products' },
    { title: 'pwn.college, Arizona State University', url: 'https://pwn.college/' },
    { title: 'pwndbg, GitHub', url: 'https://github.com/pwndbg/pwndbg' },
    { title: 'pwntools documentation', url: 'https://docs.pwntools.com/' },
    { title: 'Ghidra, National Security Agency', url: 'https://www.nsa.gov/ghidra' },
  ],
};

export default page;
