import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'gnss',
  metaTitle: 'GNSS CTF Challenges: A Beginner\'s Guide | CyberHx',
  description:
    'What is a GNSS challenge in a CTF? See how GPS and satellite navigation data becomes a puzzle, the skills and free tools you need, and where to practise.',
  keywords: [
    'GNSS CTF',
    'GPS CTF',
    'GNSS challenges',
    'GPS CTF challenge',
    'NMEA CTF',
    'satellite navigation CTF',
    'space CTF categories',
    'space security CTF',
    'Beyond the Earth GNSS',
  ],
  h1: 'GNSS challenges in CTFs, explained',
  lead:
    'GNSS challenges turn satellite navigation data, the data behind GPS, into puzzles. You read position logs, tracks, timestamps and satellite files, and the flag is hidden in the data.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Position logs, tracks, time and satellite data'],
    ['Main skills', 'Reading data, basic maths, Python'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-gnss',
      title: 'What is GNSS?',
      blocks: [
        {
          type: 'p',
          text: '**GNSS** stands for **Global Navigation Satellite System**. It is the general name for satellite systems that tell a receiver, such as your phone, where it is and what time it is.',
        },
        {
          type: 'p',
          text: 'GPS, run by the United States, is the most widely used. It is not the only one:',
        },
        {
          type: 'table',
          head: ['System', 'Run by', 'Coverage'],
          rows: [
            ['GPS', 'United States', 'Worldwide'],
            ['Galileo', 'European Union', 'Worldwide'],
            ['GLONASS', 'Russia', 'Worldwide'],
            ['BeiDou', 'China', 'Worldwide'],
            ['NavIC', 'India (ISRO)', 'India and up to 1,500 km beyond its borders'],
            ['QZSS', 'Japan', 'Regional'],
          ],
        },
        {
          type: 'p',
          text: 'Each satellite sends out its position and the exact time. A receiver works out how far away each satellite is from how long its signal took to arrive. With signals from at least **four satellites**, it can find its position and correct its own clock. This is why time matters so much in GNSS challenges.',
        },
        {
          type: 'figure',
          figure: 'gnss-four-satellites',
          caption: 'Three satellites fix the position. The fourth corrects the receiver\'s clock.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What a GNSS challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'In a CTF, you get data to work with and a short story, and the flag is hidden in the data. In Beyond the Earth, **every challenge is online**, so all you need is your own computer: no radio and no other hardware.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        {
          type: 'p',
          text: 'These are the common types of GNSS challenge:',
        },
        {
          type: 'table',
          head: ['Type', 'What you get', 'What you do'],
          rows: [
            ['Position log', 'Lines of text from a GPS receiver, in a format called NMEA', 'Read the time, latitude and longitude, and find where and when something happened'],
            ['Track drawing', 'A recorded route as a GPX, KML or NMEA file', 'Draw it on a map. The path itself can spell out the flag'],
            ['Time puzzle', 'Times in GPS time, or as a GPS week and seconds', 'Turn them into normal UTC time without falling into the leap-second trap'],
            ['Coordinate puzzle', 'Coordinates written in different formats', 'Convert them correctly and find the place they point to'],
            ['Spot the fake', 'A log where some points cannot be real', 'Find the impossible jumps or speeds, and what they hide'],
            ['Satellite data', 'RINEX files with raw satellite measurements and orbit data', 'Find which satellites were seen and when, or work out a position'],
          ],
        },
        {
          type: 'note',
          text: '**A classic trap:** GPS time never adds leap seconds, but UTC does. Since 1 January 2017, GPS time has been **18 seconds ahead of UTC**. If a challenge gives you GPS time, check which one it means.',
        },
      ],
    },
    {
      id: 'data-formats',
      title: 'The data formats you will meet',
      blocks: [
        {
          type: 'list',
          items: [
            '**NMEA 0183:** plain text lines from GPS receivers. Each line starts with a dollar sign and a name such as GPGGA (a position fix) or GPRMC (time, position, speed and date). The values are separated by commas, and a checksum after a star helps spot a damaged or changed line.',
            '**GPX and KML:** files that store tracks and waypoints. GPX comes from GPS apps and devices; KML is the format Google Earth uses.',
            '**RINEX:** the standard text format for raw GNSS data from any receiver. Observation files hold the measurements, and navigation files hold the satellites\' orbit data.',
            '**Signal recordings:** at the hard end, a file of raw radio samples recorded from an antenna. A software receiver turns it back into satellite data.',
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
            'Reading text data and spotting patterns in it.',
            'Coordinates: latitude and longitude, decimal degrees, and degrees and minutes.',
            'Time: UTC, time zones, GPS time and GPS week numbers.',
            'Basic maths: distance, speed and simple geometry.',
            '**Python**, to read files, do the maths and plot points.',
            'For hard challenges: basic radio ideas such as frequency and sampling.',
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
            ['Easy', 'Find a place from one NMEA line, or convert coordinates and look them up on a map.'],
            ['Medium', 'Plot a whole track to read the text it draws, or fix the times in a log.'],
            ['Hard', 'Work with RINEX files: find which satellites were in view, or work out a position from orbit data.'],
            ['Insane', 'Start from a raw signal recording, decode it with a software receiver, then solve the puzzle inside.'],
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
            ['[GPSBabel](https://www.gpsbabel.org/)', 'Converts waypoints, tracks and routes between GPS file formats, for example to KML for Google Earth.'],
            ['[pynmea2](https://pypi.org/project/pynmea2/)', 'A Python library that splits NMEA lines into fields you can work with.'],
            ['[RTKLIB](https://www.rtklib.com/)', 'Open-source GNSS positioning software. It reads RINEX files, plots results and exports them for Google Earth.'],
            ['[GNSS-SDR](https://gnss-sdr.org/)', 'An open-source software receiver. It turns recorded signal files into satellite data and positions.'],
            ['Google Earth or [QGIS](https://qgis.org/)', 'Show tracks and points on a map, so hidden shapes and text become visible.'],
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
            'Learn how GNSS works. ESA\'s free [Navipedia](https://gssc.esa.int/navipedia/index.php/Main_Page) wiki explains it from the basics up.',
            'Export a track from your own phone or fitness app as a GPX file, and open it on a map.',
            'Read a few NMEA lines by hand: find the time, the latitude and the longitude.',
            'Write a short Python script that reads a log and prints every position.',
            'Open a RINEX file with RTKLIB and see which satellites it holds.',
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
          text: 'Work only with the files, recordings and online services a CTF or lab gives you. **Never transmit on GNSS frequencies.** Jamming or faking real GNSS signals can put aircraft, ships and emergency services at risk, and it is against the law in many countries. In the United States, for example, using a GPS jammer breaks federal law.',
        },
        {
          type: 'p',
          text: 'Solving a GNSS challenge means reading and analysing data. It never means sending a signal over the air.',
        },
      ],
    },
  ],
  inEvent:
    'GNSS is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What is a GNSS challenge in a CTF?',
      a: 'A puzzle built on satellite navigation data, such as position logs, tracks, timestamps, coordinates or satellite data files. You find the flag by reading and analysing that data.',
    },
    {
      q: 'Is GPS the same as GNSS?',
      a: 'GPS is one GNSS, run by the United States. GNSS is the general name. Galileo (European Union), GLONASS (Russia) and BeiDou (China) also work worldwide, and NavIC (India) and QZSS (Japan) are regional systems.',
    },
    {
      q: 'Do I need a radio or an SDR for GNSS challenges?',
      a: 'No. Every challenge in Beyond the Earth is online, so you solve it from your own computer. GNSS challenges give you data to analyse, such as position logs, satellite data files or signal recordings. Never transmit on GNSS frequencies.',
    },
    {
      q: 'Is it legal to hack GNSS?',
      a: 'Analysing data and recordings in a CTF or a lab is legal. Jamming or faking real GNSS signals is illegal in many countries and can put lives at risk. In the United States, using a GPS jammer breaks federal law.',
    },
    {
      q: 'Why is GPS time different from UTC?',
      a: 'GPS time started on 6 January 1980 and never adds leap seconds, but UTC does. Since 1 January 2017, GPS time has been 18 seconds ahead of UTC. Receivers correct for it, and a challenge may test whether you do.',
    },
    {
      q: 'Which programming language helps most?',
      a: 'Python is a good start. It makes it easy to read files, do the maths and plot points, and libraries such as pynmea2 read NMEA lines for you.',
    },
    {
      q: 'Is GNSS part of Beyond the Earth?',
      a: 'Yes. GNSS is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'Other Global Navigation Satellite Systems (GNSS), GPS.gov', url: 'https://www.gps.gov/systems/gnss/' },
    { title: 'How does it work? Satellite navigation, ESA', url: 'https://www.esa.int/Applications/Satellite_navigation/How_does_it_work' },
    { title: 'GPS timing data and information, U.S. Naval Observatory', url: 'https://www.cnmoc.usff.navy.mil/Our-Commands/United-States-Naval-Observatory/Precise-Time-Department/Global-Positioning-System/GPS-Timing-Data-and-Information/' },
    { title: 'Satellite navigation services (NavIC), ISRO', url: 'https://www.isro.gov.in/SatelliteNavigationServices.html' },
    { title: 'NMEA revealed, gpsd project', url: 'https://gpsd.gitlab.io/gpsd/NMEA.html' },
    { title: 'RINEX format, NASA Earthdata', url: 'https://www.earthdata.nasa.gov/about/esdis/esco/standards-practices/rinex' },
    { title: 'Jammer enforcement, U.S. Federal Communications Commission', url: 'https://www.fcc.gov/general/jammer-enforcement' },
  ],
};

export default page;
