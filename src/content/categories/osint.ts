import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'osint',
  metaTitle: 'OSINT CTF Challenges Explained | CyberHx',
  description:
    'What are OSINT challenges in a CTF? Learn how to find answers in public information such as photos, maps and old web pages, plus free tools and ethics.',
  keywords: [
    'OSINT CTF',
    'OSINT challenges',
    'open source intelligence',
    'OSINT for beginners',
    'geolocation CTF',
    'OSINT tools',
    'CTF categories',
    'Beyond the Earth OSINT',
  ],
  h1: 'OSINT challenges in CTFs, explained',
  lead:
    'OSINT means open-source intelligence: answers found in public information. In a CTF, you get a photo, a name or a small clue, and you follow public sources such as maps, websites and records until you reach the flag.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Photos, maps, websites and public records'],
    ['Main skills', 'Observation, searching, patience'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-it',
      title: 'What is OSINT?',
      blocks: [
        {
          type: 'p',
          text: 'OSINT is the work of collecting and checking information that anyone can access: websites, maps, satellite images, public records and posts. Journalists use it to verify events, and security teams use it to see what attackers could learn about them.',
        },
        {
          type: 'p',
          text: 'It is one of the most beginner-friendly CTF categories, because it needs curiosity more than coding.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What an OSINT challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'You get a starting clue and a question, such as "where was this photo taken?" The answer, or a detail you find on the way, is the flag. In Beyond the Earth, **every challenge is online**, so all you need is your own computer and a browser.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        { type: 'p', text: 'These are the common types of OSINT challenge:' },
        {
          type: 'table',
          head: ['Type', 'What you get', 'What you do'],
          rows: [
            ['Geolocation', 'A photo or video', 'Use signs, buildings, landscape and shadows to find the exact place'],
            ['Image metadata', 'An image file', 'Read hidden details such as the camera, the date or a GPS position'],
            ['Web history', 'A website or an old link', 'Use web archives to see what a page said before it changed'],
            ['Online identity', 'A username or a made-up person in the story', 'Follow public profiles to answer a question about the story'],
            ['Space OSINT', 'A satellite name, launch or ground station', 'Use public catalogues, launch records and maps to answer a question'],
            ['Transport', 'A clue about a ship, plane or satellite', 'Use public tracking data to find where it was'],
          ],
        },
      ],
    },
    {
      id: 'method',
      title: 'A simple method that works',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Read the question twice.** Note exactly what it asks for, such as a city, a date or a name.',
            '**List every clue** in what you were given: text, signs, file details, the time of day.',
            '**Search one clue at a time**, and write down each source you use.',
            '**Check each answer in a second, independent source** before you trust it.',
            '**Stop when you have the answer.** Do not dig into people beyond what the challenge asks.',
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
            'Careful observation: noticing small details in photos and text.',
            'Search engine skills: exact phrases, site filters and image search.',
            'Map skills: street-level imagery, satellite views and comparing angles.',
            'Basic web knowledge: how sites, archives and metadata work.',
            'Taking notes, so you can retrace your steps.',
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
            ['Easy', 'Name the city in a photo with a clear sign, or read a GPS position from an image\'s metadata.'],
            ['Medium', 'Find the exact street from buildings and road markings, or recover an old page from a web archive.'],
            ['Hard', 'Combine several small clues across sources, such as a photo, an archived page and a map.'],
            ['Insane', 'Very little to start with, many false leads and answers that need careful checking.'],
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
            ['Map services and Google Earth', 'Satellite views and street-level imagery for checking places.'],
            ['Reverse image search', 'Search engines that find where else a picture appears online.'],
            ['[Wayback Machine](https://web.archive.org/)', 'The Internet Archive\'s free archive of old versions of web pages.'],
            ['[ExifTool](https://exiftool.org/)', 'Reads the hidden metadata in photos and other files.'],
            ['[Bellingcat Online Investigations Toolkit](https://bellingcat.gitbook.io/toolkit)', 'A guide to open-source research tools, from geolocation to transport tracking, marked free or paid.'],
            ['[CelesTrak](https://celestrak.org/)', 'Public orbit data, useful for space questions about satellites.'],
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
            'Practise on your own photos: read their metadata with ExifTool and see what they reveal.',
            'Play geolocation games and try to name a place from small details.',
            'Learn the advanced search operators of your search engine.',
            'Use the Wayback Machine to compare old and new versions of a site you know.',
            'Browse the [Bellingcat toolkit](https://bellingcat.gitbook.io/toolkit) to see which tools exist for each kind of question.',
            'Play a CTF such as [Beyond the Earth](/beyond-the-earth).',
          ],
        },
      ],
    },
    {
      id: 'legal',
      title: 'Stay legal and ethical',
      blocks: [
        {
          type: 'note',
          text: 'Use only public information, and only for what the challenge asks. **Never contact, follow, threaten or expose real people**, and never try to log in to accounts that are not yours. Respect each website\'s terms of use.',
        },
        {
          type: 'p',
          text: 'If you find something sensitive about a real person by accident, leave it out of your answer and tell the organisers.',
        },
      ],
    },
  ],
  inEvent:
    'OSINT is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer and a browser. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What is OSINT in a CTF?',
      a: 'A category where you answer questions using public information such as photos, maps, websites and records. The answer, or something you find on the way, is the flag.',
    },
    {
      q: 'Is OSINT good for beginners?',
      a: 'Yes. It needs curiosity, patience and good searching more than coding, so it is a good first category for new players.',
    },
    {
      q: 'What is geolocation?',
      a: 'Finding where a photo or video was taken from what it shows, such as signs, buildings, landscape, road markings and shadows.',
    },
    {
      q: 'Is OSINT legal?',
      a: 'Collecting public information is generally legal, but how you use it matters. Never harass, contact or expose real people, never log in to accounts that are not yours, and follow each site\'s terms.',
    },
    {
      q: 'Do I need special tools for OSINT?',
      a: 'No. A browser, a map service, reverse image search and the Wayback Machine are enough for many beginner challenges. Guides such as the Bellingcat toolkit list more tools when you need them.',
    },
    {
      q: 'Is OSINT part of Beyond the Earth?',
      a: 'Yes. OSINT is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'Bellingcat Online Investigations Toolkit', url: 'https://bellingcat.gitbook.io/toolkit' },
    { title: 'What is the Wayback Machine?, Internet Archive', url: 'https://help.archive.org/help/wayback-machine-general-information/' },
    { title: 'ExifTool by Phil Harvey', url: 'https://exiftool.org/' },
    { title: 'CelesTrak', url: 'https://celestrak.org/' },
  ],
};

export default page;
