import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'cryptography',
  metaTitle: 'Cryptography CTF Challenges Explained | CyberHx',
  description:
    'What are crypto challenges in a CTF? Learn ciphers, XOR, RSA and hashes in simple words, plus the skills, free tools like CyberChef and where to practise.',
  keywords: [
    'cryptography CTF',
    'crypto CTF challenges',
    'CTF crypto for beginners',
    'RSA CTF',
    'XOR cipher',
    'CyberChef',
    'CryptoHack',
    'CTF categories',
    'Beyond the Earth cryptography',
  ],
  h1: 'Cryptography challenges in CTFs, explained',
  lead:
    'Crypto challenges give you encrypted or encoded data and the code or clues behind it. You find the weakness in how it was protected and recover the message, which holds the flag.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Ciphertexts, keys and code'],
    ['Main skills', 'Maths, Python, careful reading'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-it',
      title: 'What is cryptography?',
      blocks: [
        {
          type: 'p',
          text: 'Cryptography protects data so that only the right people can read it or trust it. It keeps messages private, proves who sent them and shows whether they were changed.',
        },
        {
          type: 'p',
          text: 'Good cryptography is very hard to break. CTF challenges use broken versions on purpose: a weak key, a reused value, a home-made cipher or a small mistake in how a strong one is used.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What a crypto challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'You usually get the encrypted data and the program that made it, or a service to talk to. In Beyond the Earth, **every challenge is online**, so all you need is your own computer.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        { type: 'p', text: 'These are the common types of crypto challenge:' },
        {
          type: 'table',
          head: ['Type', 'What you get', 'What you do'],
          rows: [
            ['Encoding', 'Text in Base64, hex or several layers', 'Spot the formats and decode them in the right order'],
            ['Classic cipher', 'A message in an old cipher such as Caesar or Vigenère', 'Find the key using letter patterns and frequency'],
            ['XOR', 'Bytes mixed with a key using XOR', 'Use known parts of the message to recover the key'],
            ['Block cipher misuse', 'AES used in a weak way, such as ECB mode', 'Use the patterns the mistake leaks'],
            ['RSA', 'A public key and an encrypted number', 'Find the weak choice, such as primes that are too close together, and recover the message'],
            ['Hashes and randomness', 'Hashes or "random" values', 'Find the predictable part that lets you guess or forge them'],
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
            '**Encoding is not encryption:** Base64 and hex only change how data is written. Anyone can reverse them, with no key.',
            '**Symmetric encryption:** the same key locks and unlocks, as in AES.',
            '**Public-key encryption:** one key is public and one is private, as in RSA. RSA is safe only while it stays hard to split a huge number into its two prime factors.',
            '**Hashes:** one-way fingerprints of data. The same input always gives the same hash, and a good hash cannot be turned back into its input.',
            '**XOR:** a simple bit operation used inside many ciphers. XOR with the same key twice gives back the original.',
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
            '**Python**: bytes, big integers and short scripts.',
            'Number theory basics: prime numbers, modular arithmetic and greatest common divisors.',
            'Binary, hex and bit operations such as XOR.',
            'Reading code carefully to spot the one weak line.',
            'Basic statistics, such as letter frequency, for classic ciphers.',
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
            ['Easy', 'Decode Base64 or hex, or break a Caesar cipher.'],
            ['Medium', 'Recover a repeating XOR key, or break RSA set up with a badly chosen key.'],
            ['Hard', 'Use a leak in an AES mode or its padding, or break a custom cipher with maths.'],
            ['Insane', 'Advanced maths such as lattices or elliptic curves, often with very little help.'],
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
            ['[CyberChef](https://gchq.github.io/CyberChef/)', 'A free web app from GCHQ with over 300 operations, from Base64 and XOR to AES and hashing.'],
            ['[SageMath](https://www.sagemath.org/)', 'Free, open-source maths software built on Python. Strong for number theory and the maths behind RSA.'],
            ['Python', 'For scripts, with a crypto library for standard ciphers such as AES.'],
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
            'Learn Python well enough to work with bytes and big integers.',
            'Play the free courses on [CryptoHack](https://cryptohack.org/), starting with the introduction.',
            'Try the [Cryptopals](https://cryptopals.com/) challenges, a set of exercises that show attacks on real-world crypto.',
            'Solve the crypto problems in [picoCTF](https://picoctf.org/).',
            'Learn the maths as you meet it: modular arithmetic first, then the basics of RSA.',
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
          text: 'Break only the data and systems a CTF or lab gives you. **Trying to decrypt other people\'s data or get past real security without permission is illegal.**',
        },
        {
          type: 'p',
          text: 'In your own projects, use well-known libraries and never invent your own cipher. CTF challenges show how home-made crypto can fail.',
        },
      ],
    },
  ],
  inEvent:
    'Cryptography is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What is crypto in a CTF?',
      a: 'A category where you recover hidden messages by finding the weakness in how data was encoded or encrypted.',
    },
    {
      q: 'Do I need advanced maths?',
      a: 'Not to start. Easy challenges need only encodings and simple ciphers. Harder ones use number theory, which you can learn step by step on CryptoHack.',
    },
    {
      q: 'Is Base64 encryption?',
      a: 'No. Base64 is an encoding: it only changes how data is written, and anyone can decode it without a key.',
    },
    {
      q: 'What is CyberChef?',
      a: 'A free web app made by GCHQ for transforming data, such as decoding Base64, XOR, AES decryption and hashing, all in your browser.',
    },
    {
      q: 'Is it legal to break encryption?',
      a: 'In a CTF or on your own data, yes. Breaking the protection on data or systems that are not yours, without permission, is illegal.',
    },
    {
      q: 'Is cryptography part of Beyond the Earth?',
      a: 'Yes. Cryptography is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'CryptoHack FAQ', url: 'https://cryptohack.org/faq/' },
    { title: 'The Cryptopals crypto challenges', url: 'https://cryptopals.com/' },
    { title: 'How GCHQ made its CyberChef app open source, GOV.UK', url: 'https://www.gov.uk/government/case-studies/how-gchq-made-its-cyberchef-app-open-source' },
    { title: 'SageMath', url: 'https://www.sagemath.org/' },
    { title: 'picoCTF, Carnegie Mellon University', url: 'https://picoctf.org/' },
  ],
};

export default page;
