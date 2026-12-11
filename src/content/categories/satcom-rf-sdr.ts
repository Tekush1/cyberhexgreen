import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'satcom-rf-sdr',
  metaTitle: 'SATCOM, RF and SDR CTF Challenges Explained | CyberHx',
  description:
    'What are SATCOM, RF and SDR challenges in a CTF? See how radio recordings and satellite links become puzzles, plus the skills, free tools and safe practice.',
  keywords: [
    'SATCOM CTF',
    'RF CTF',
    'SDR CTF',
    'software defined radio CTF',
    'radio CTF challenges',
    'satellite communication CTF',
    'signal analysis CTF',
    'space CTF categories',
    'Beyond the Earth SATCOM',
  ],
  h1: 'SATCOM, RF and SDR challenges in CTFs, explained',
  lead:
    'These challenges are about radio: the signals that carry commands up to a satellite and data back down. You get recordings of signals, find the message inside and decode it to reach the flag.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Signal recordings, packets and telemetry'],
    ['Main skills', 'Signal basics, Python, patience'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-it',
      title: 'What are SATCOM, RF and SDR?',
      blocks: [
        {
          type: 'p',
          text: '**SATCOM** means satellite communications. **RF** stands for radio frequency: the radio waves that carry signals through the air and through space. **SDR** means software-defined radio: a radio where most of the work, such as tuning and decoding, is done by software on a computer.',
        },
        {
          type: 'p',
          text: 'A satellite and its ground station talk over radio. The ground station sends commands up, and the satellite sends telemetry (health data such as temperatures and battery level) and mission data back down.',
        },
        {
          type: 'figure',
          figure: 'satcom-link',
          caption: 'The uplink carries commands to the satellite. The downlink carries telemetry and data back to the ground.',
        },
        {
          type: 'p',
          text: 'Instead of a separate radio for every job, one general-purpose receiver and free software such as GNU Radio can handle many kinds of signals. GNU Radio also works on recorded files, with no radio hardware at all.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What a SATCOM, RF or SDR challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'You get a signal recording or a stream of radio data and a short story, and the flag is hidden in the signal. In Beyond the Earth, **every challenge is online**, so all you need is your own computer: no radio and no antenna.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        { type: 'p', text: 'These are the common types of radio challenge:' },
        {
          type: 'table',
          head: ['Type', 'What you get', 'What you do'],
          rows: [
            ['Find the signal', 'A recording with several signals and noise', 'Look at it as a waterfall (a picture of frequency over time) and find the one that matters'],
            ['Demodulate', 'A recording of one signal', 'Work out how the data was put on the wave, then turn it back into bits'],
            ['Decode the bits', 'A stream of bits or bytes', 'Find where each packet starts, check its checksum and read its fields'],
            ['Telemetry puzzle', 'Packets from a satellite in a known format', 'Read the values, such as battery level or position, and find what does not fit'],
            ['Pictures and sound', 'An image or audio sent over radio', 'Turn the signal back into the picture or message it carries'],
            ['Doppler', 'A recording from a passing satellite', 'Correct the frequency drift caused by the satellite moving fast'],
          ],
        },
        {
          type: 'note',
          text: '**Tip:** look at a signal before you try to decode it. Its shape on the waterfall, its width and how it changes over time tell you a lot about how it was sent.',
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
            '**Frequency:** how many times per second a wave repeats, measured in hertz (Hz). Each signal sits at its own frequency.',
            '**Modulation:** the way data is put onto a wave, by changing its strength (AM), its frequency (FM, FSK) or its timing, called phase (PSK).',
            '**Sample rate:** how many measurements per second a recording holds. You need it to read a recording correctly.',
            '**IQ recording:** the usual format for SDR recordings. Each sample is stored as a pair of numbers (I and Q), so software can see both the strength and the phase of the signal.',
            '**Doppler shift:** a passing satellite\'s frequency seems to slide up as it comes closer and down as it moves away.',
            '**Packets and checksums:** data is sent in packets with a header and a checksum (CRC) that reveals errors. Many space missions use packet formats from CCSDS, an international committee of space agencies.',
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
            'Basic maths: sine waves, frequency and a little trigonometry.',
            'Binary and hex: reading bits and bytes, and how numbers are stored.',
            '**Python**, with NumPy for handling long arrays of samples.',
            'Reading a waterfall or spectrogram.',
            'Reading a protocol document and matching it to real bytes.',
            'Patience: radio challenges reward slow, careful steps.',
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
            ['Easy', 'Find a signal in a waterfall, or read a message drawn into the spectrum.'],
            ['Medium', 'Demodulate a simple signal, such as on-off keying or FSK, and decode the bits into text.'],
            ['Hard', 'Recover packets from a noisy recording, fix their framing and checksums, and read the telemetry fields.'],
            ['Insane', 'Decode an unknown protocol with no documentation, or correct Doppler and timing in a realistic recording.'],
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
            ['[GNU Radio](https://www.gnuradio.org/)', 'A free, open-source toolkit of signal-processing blocks for building software radios. It works on recorded files too, with no radio hardware.'],
            ['[Universal Radio Hacker](https://github.com/jopohl/urh)', 'Free software for investigating unknown wireless protocols. It helps you demodulate a recording and label the fields in the bits.'],
            ['[SatNOGS](https://network.satnogs.org/)', 'An open network of satellite ground stations run by the Libre Space Foundation. Its observations are public, so you can study real satellite signals.'],
            ['[CCSDS Blue Books](https://public.ccsds.org/Publications/BlueBooks.aspx)', 'The official space data standards, such as the Space Packet Protocol, free to download. Useful when a challenge uses real space packet formats.'],
            ['Python with NumPy', 'For reading samples, doing the maths and plotting signals.'],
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
            'Learn the basics of waves: frequency, amplitude and phase.',
            'Install GNU Radio and work through its beginner tutorials, using recorded or generated signals.',
            'Open a few public observations on the [SatNOGS Network](https://network.satnogs.org/) and study their waterfalls.',
            'Load a recording into Universal Radio Hacker and turn a simple signal into bits.',
            'Read how a space packet is built in the CCSDS Space Packet Protocol, then try to read real packet bytes.',
            'Try past space CTF challenges and read the write-ups. The [Hack-A-Sat](https://github.com/cromulencellc) challenges and solutions are public on GitHub.',
            'Play a space CTF such as [Beyond the Earth](/beyond-the-earth), and read our [space security CTF guide](/space-security-ctf).',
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
          text: 'Work only with the recordings, files and simulators a CTF or lab gives you. **Never transmit to a satellite**, and never transmit on frequencies you are not licensed for. In many countries you need a licence to transmit at all: in the United States, for example, amateur radio operators must hold an FCC licence.',
        },
        {
          type: 'p',
          text: 'Rules for listening to radio differ from country to country, so check your local law before you set up a receiver. Solving these challenges means analysing data. It never means sending a signal over the air.',
        },
      ],
    },
  ],
  inEvent:
    'SATCOM, RF and SDR is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What is an SDR challenge in a CTF?',
      a: 'A puzzle built on radio signals. You get a recording of a signal, find the data hidden in it and decode it to reach the flag.',
    },
    {
      q: 'Do I need a radio or an SDR dongle?',
      a: 'No. Every challenge in Beyond the Earth is online, so the radio data comes as recordings or streams that you analyse on your own computer. A receiver is a fun extra for practice, never a requirement.',
    },
    {
      q: 'Is it legal to receive satellite signals?',
      a: 'The rules for listening differ by country, so check your local law. Transmitting needs a licence in many countries, and you must never transmit to a satellite you do not operate.',
    },
    {
      q: 'What is a waterfall in SDR?',
      a: 'A picture of a radio recording: frequency runs across, time runs down and brightness shows signal strength. It is the first thing to look at in most radio challenges.',
    },
    {
      q: 'Which programming language helps most?',
      a: 'Python, with NumPy for the maths. GNU Radio lets you build signal chains by connecting blocks, and its applications are mostly written in Python.',
    },
    {
      q: 'Is SATCOM part of Beyond the Earth?',
      a: 'Yes. SATCOM, RF and SDR is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'GNU Radio project', url: 'https://www.gnuradio.org/' },
    { title: 'Universal Radio Hacker, GitHub', url: 'https://github.com/jopohl/urh' },
    { title: 'SatNOGS Network, Libre Space Foundation', url: 'https://network.satnogs.org/' },
    { title: 'CCSDS Blue Books: Recommended Standards', url: 'https://public.ccsds.org/Publications/BlueBooks.aspx' },
    { title: 'Amateur Radio Service, U.S. Federal Communications Commission', url: 'https://www.fcc.gov/amateur-radio-service' },
    { title: 'Hack-A-Sat challenge releases, GitHub', url: 'https://github.com/cromulencellc' },
  ],
};

export default page;
