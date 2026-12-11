import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'forensics',
  metaTitle: 'Forensics CTF Challenges Explained | CyberHx',
  description:
    'What are forensics challenges in a CTF? See how files, network captures, memory and disk images hide flags, plus the skills, free tools and practice sites.',
  keywords: [
    'forensics CTF',
    'digital forensics CTF',
    'CTF forensics for beginners',
    'steganography CTF',
    'Wireshark CTF',
    'memory forensics',
    'CTF categories',
    'Beyond the Earth forensics',
  ],
  h1: 'Forensics challenges in CTFs, explained',
  lead:
    'Forensics challenges hand you evidence: a file, a network capture, a memory dump or a disk image. You investigate it like a detective and find the flag hidden in the data.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Files, network captures, memory and disks'],
    ['Main skills', 'File formats, networking, patience'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-it',
      title: 'What is digital forensics?',
      blocks: [
        {
          type: 'p',
          text: 'Digital forensics is the work of finding out what happened on a computer or network from the traces left behind. Incident responders use it after an attack to see how the attackers got in and what they did.',
        },
        {
          type: 'p',
          text: 'Many CTFs also put **steganography**, the hiding of data inside images, audio or other files, in the forensics category.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What a forensics challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'You download the evidence and a short story about what happened. In Beyond the Earth, **every challenge is online**, so all you need is your own computer.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        { type: 'p', text: 'These are the common types of forensics challenge:' },
        {
          type: 'table',
          head: ['Type', 'What you get', 'What you do'],
          rows: [
            ['File analysis', 'A file that is damaged, renamed or not what it seems', 'Check its real type, repair it and look inside'],
            ['Steganography', 'An image or audio file', 'Find data hidden in the pixels, the metadata or the sound'],
            ['Network capture', 'A PCAP file of recorded traffic', 'Follow the conversations and pull out files or secrets'],
            ['Memory dump', 'A copy of a computer\'s RAM', 'Find the programs, commands and keys that were in memory'],
            ['Disk image', 'A copy of a whole drive', 'Recover deleted files and build a timeline of events'],
            ['Logs', 'Server or system logs', 'Spot the attacker\'s steps among normal activity'],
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
            '**File signatures:** most file types start with fixed "magic bytes". They reveal the real type even when the name lies.',
            '**Metadata:** hidden details inside files, such as the camera model, GPS position, author or edit dates.',
            '**PCAP:** the common file format for recorded network traffic, opened with tools such as Wireshark.',
            '**Timeline:** putting events in order by time. It turns scattered clues into a story.',
            '**Carving:** pulling files out of raw data by their signatures, even when the file system is gone.',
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
            'How files are built: headers, chunks and common formats such as PNG, JPEG, ZIP and PDF.',
            'Networking basics: IP addresses, ports, TCP and HTTP.',
            'Operating systems: where Windows and Linux keep logs, users and history.',
            'Hex: reading raw bytes in a hex editor.',
            '**Python**, to automate searching and decoding.',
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
            ['Easy', 'Find a flag in a file\'s metadata, or repair a file whose first bytes were changed.'],
            ['Medium', 'Follow a conversation in a network capture and export the file it carried.'],
            ['Hard', 'Analyse a memory dump to find out what a suspicious program did.'],
            ['Insane', 'Rebuild a whole attack from a disk image, memory and logs together.'],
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
            ['[Wireshark](https://www.wireshark.org/)', 'A free, open-source network protocol analyzer for capturing and browsing network traffic.'],
            ['[Volatility 3](https://volatilityfoundation.org/)', 'A free memory forensics framework for pulling evidence out of RAM dumps.'],
            ['[Autopsy](https://www.sleuthkit.org/autopsy/)', 'A free digital forensics platform for disk images: deleted files, timelines, web activity and more.'],
            ['[ExifTool](https://exiftool.org/)', 'A free tool for reading and writing metadata in images, audio, video and PDF files.'],
            ['[binwalk](https://github.com/ReFirmLabs/binwalk)', 'A free tool that finds, and can extract, files hidden inside other files.'],
            ['[CyberChef](https://gchq.github.io/CyberChef/)', 'A free web app for decoding the data you dig out.'],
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
            'Learn how common file formats are built, and open some files in a hex editor.',
            'Install Wireshark and watch your own computer\'s traffic to learn what normal looks like.',
            'Read the metadata of your own photos with ExifTool to see what they reveal.',
            'Solve the forensics problems in [picoCTF](https://picoctf.org/).',
            'Try the free labs on [CyberDefenders](https://cyberdefenders.org/), a practice site for defenders.',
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
          text: 'Analyse only the evidence a CTF or lab gives you, or data that is your own. **Capturing other people\'s network traffic or reading their files without permission is illegal in many countries.**',
        },
        { type: 'p', text: 'Some practice files contain real malware samples. Open them only in a virtual machine, never on your main computer.' },
      ],
    },
  ],
  inEvent:
    'Forensics is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What is forensics in a CTF?',
      a: 'A category where you investigate evidence such as files, network captures, memory dumps or disk images to find a hidden flag.',
    },
    {
      q: 'Is steganography part of forensics?',
      a: 'In many CTFs, yes. Steganography means hiding data inside images, audio or other files, and finding it is a forensics skill.',
    },
    {
      q: 'What is a PCAP file?',
      a: 'A file of recorded network traffic. You open it in a tool such as Wireshark to see every packet and follow the conversations.',
    },
    {
      q: 'Is forensics good for beginners?',
      a: 'Yes. Easy forensics challenges need only free tools and careful looking, and they teach skills used in real security jobs such as incident response.',
    },
    {
      q: 'Is it legal to practise forensics?',
      a: 'Yes, with CTF files, practice labs and your own data. Capturing or reading other people\'s data without permission is not.',
    },
    {
      q: 'Is forensics part of Beyond the Earth?',
      a: 'Yes. Forensics is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'About Wireshark', url: 'https://www.wireshark.org/about.html' },
    { title: 'The Volatility Framework, Volatility Foundation', url: 'https://volatilityfoundation.org/' },
    { title: 'Autopsy, The Sleuth Kit', url: 'https://www.sleuthkit.org/autopsy/' },
    { title: 'ExifTool by Phil Harvey', url: 'https://exiftool.org/' },
    { title: 'binwalk, GitHub', url: 'https://github.com/ReFirmLabs/binwalk' },
    { title: 'CyberDefenders blue team labs', url: 'https://cyberdefenders.org/' },
  ],
};

export default page;
