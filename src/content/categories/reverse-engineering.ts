import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'reverse-engineering',
  metaTitle: 'Reverse Engineering CTF Challenges Explained | CyberHx',
  description:
    'What is reverse engineering in a CTF? Learn how to work out what a program does without its source, plus skills, free tools like Ghidra and practice sites.',
  keywords: [
    'reverse engineering CTF',
    'reversing CTF',
    'reverse engineering for beginners',
    'crackme',
    'Ghidra',
    'assembly',
    'CTF categories',
    'Beyond the Earth reverse engineering',
  ],
  h1: 'Reverse engineering challenges in CTFs, explained',
  lead:
    'Reverse engineering, or "reversing", means working out what a program does when you only have the compiled file, not the source code. In a CTF, the program hides a flag or checks for a secret input, and you work out what it wants.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Compiled programs and firmware'],
    ['Main skills', 'Assembly, C, patience'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-it',
      title: 'What is reverse engineering?',
      blocks: [
        {
          type: 'p',
          text: 'When code is compiled, readable source code becomes machine code that only the processor understands. Reverse engineering turns that machine code back into something a person can read and reason about.',
        },
        {
          type: 'p',
          text: 'Security teams use it to study malware and to check software whose source they cannot see. Space security CTFs use it too, on satellite and ground station software.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What a reverse engineering challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'You download a program and a short story. It may ask for a password, unlock a message only with the right key, or behave strangely on purpose. In Beyond the Earth, **every challenge is online**, so all you need is your own computer.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        { type: 'p', text: 'These are the common types of reversing challenge:' },
        {
          type: 'table',
          head: ['Type', 'What you get', 'What you do'],
          rows: [
            ['Crackme', 'A program that asks for a password or key', 'Find the check and work out the input that passes it'],
            ['Hidden flag', 'A program that builds or hides the flag in memory', 'Follow the logic, or watch it in a debugger, to recover the flag'],
            ['Custom encoding', 'A program that scrambles data', 'Understand the scrambling and write code that reverses it'],
            ['Unusual target', 'Firmware, a Java or .NET app, an Android app or another processor', 'Learn the format first, then apply the same method'],
            ['Obfuscated code', 'A program made deliberately confusing', 'Strip away the noise to find the real logic'],
          ],
        },
      ],
    },
    {
      id: 'key-ideas',
      title: 'Key ideas in plain words',
      blocks: [
        {
          type: 'list',
          items: [
            '**Static analysis:** reading the program without running it, with a disassembler or decompiler.',
            '**Dynamic analysis:** running the program in a debugger and watching what it does, step by step.',
            '**Disassembler and decompiler:** a disassembler shows machine code as assembly; a decompiler goes further and rebuilds C-like code.',
            '**File formats:** programs come as ELF files on Linux and PE (.exe) files on Windows. The format tells you where code and data live.',
            '**Architectures:** many challenges use x86-64, but satellites and small devices often run on ARM or other processors.',
            '**Packing and obfuscation:** tricks that hide code. Undo them first, then analyse.',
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
            'C: how source code turns into loops, conditions and function calls.',
            'Assembly basics for x86-64: registers, the stack and common instructions.',
            'Number systems: binary, hex and how values are stored in memory.',
            'Using a debugger: breakpoints, stepping and reading memory.',
            '**Python**, to write the "undo" script once you understand the logic.',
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
            ['Easy', 'The password sits in the program as plain text, or a simple comparison gives it away.'],
            ['Medium', 'The input is checked through a few steps of maths or XOR that you must reverse.'],
            ['Hard', 'Custom virtual machines, anti-debugging tricks or a large program to search.'],
            ['Insane', 'Heavy obfuscation, unusual processors or firmware with no documentation.'],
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
            ['[Ghidra](https://github.com/NationalSecurityAgency/ghidra)', 'A free, open-source reverse engineering suite from the US NSA, with a disassembler and decompiler for many processors.'],
            ['[IDA Free](https://hex-rays.com/ida-free)', 'The free version of the IDA disassembler for x86 and x64 programs, with a cloud decompiler. Not for commercial use.'],
            ['[GDB](https://www.sourceware.org/gdb/)', 'The GNU debugger, for running Linux programs step by step.'],
            ['[CyberChef](https://gchq.github.io/CyberChef/)', 'A free web app for decoding data you find inside a program, such as Base64 or XOR.'],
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
            'Learn C, then compile tiny programs and look at the assembly they produce.',
            'Read the free book [Reverse Engineering for Beginners](https://beginners.re/) by Dennis Yurichev.',
            'Install Ghidra and open your own small programs to see how they look.',
            'Solve easy crackmes on [crackmes.one](https://crackmes.one/), a site of challenges made to be solved.',
            'Do the reverse engineering problems in [picoCTF](https://picoctf.org/) and the modules on [pwn.college](https://pwn.college/).',
            'Play a CTF such as [Beyond the Earth](/beyond-the-earth).',
          ],
        },
      ],
    },
    {
      id: 'legal',
      title: 'Stay legal and safe',
      blocks: [
        {
          type: 'note',
          text: 'Reverse engineer only programs made for practice, your own code and the files a CTF gives you. **Software licences and laws in many countries limit reverse engineering of commercial software**, so check before you open anything else.',
        },
        { type: 'p', text: 'Never run unknown programs on your main computer. Use a virtual machine for anything you do not trust.' },
      ],
    },
  ],
  inEvent:
    'Reverse engineering is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What is reverse engineering in a CTF?',
      a: 'A category where you get a compiled program without its source code and work out what it does, usually to find a hidden flag or the input it accepts.',
    },
    {
      q: 'Do I need to know assembly?',
      a: 'You need to read basic assembly. Decompilers such as Ghidra show C-like code that helps a lot, and knowing assembly lets you check what the decompiler shows.',
    },
    {
      q: 'What is a crackme?',
      a: 'A small program made on purpose to be reverse engineered. It usually asks for a password or key, and you work out the right one.',
    },
    {
      q: 'Ghidra or IDA: which should I use?',
      a: 'Both work. Ghidra is free and open source, with a decompiler. IDA Free costs nothing for non-commercial use and has a cloud decompiler for x86 and x64. Try both and keep the one you find easier.',
    },
    {
      q: 'Is reverse engineering legal?',
      a: 'On practice programs, your own code and CTF files, yes. For commercial software, licences and laws often limit it and the rules differ by country, so check first.',
    },
    {
      q: 'Is reverse engineering part of Beyond the Earth?',
      a: 'Yes. Reverse engineering is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'Ghidra, National Security Agency', url: 'https://www.nsa.gov/ghidra' },
    { title: 'IDA Free, Hex-Rays', url: 'https://hex-rays.com/ida-free' },
    { title: 'Reverse Engineering for Beginners, Dennis Yurichev', url: 'https://beginners.re/' },
    { title: 'crackmes.one', url: 'https://crackmes.one/' },
    { title: 'pwn.college, Arizona State University', url: 'https://pwn.college/' },
    { title: 'CyberChef, GCHQ', url: 'https://github.com/gchq/CyberChef' },
  ],
};

export default page;
