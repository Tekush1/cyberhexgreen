import type { CategoryPageData } from './types';

const page: CategoryPageData = {
  slug: 'orbital-mechanics',
  metaTitle: 'Orbital Mechanics CTF Challenges Explained | CyberHx',
  description:
    'What are orbital mechanics challenges in a CTF? Learn orbits, TLE data and satellite passes in simple words, plus free tools and how to practise.',
  keywords: [
    'orbital mechanics CTF',
    'satellite orbit CTF',
    'TLE CTF',
    'two-line element set',
    'orbital mechanics for beginners',
    'satellite tracking',
    'SGP4',
    'space CTF categories',
    'Beyond the Earth orbital mechanics',
  ],
  h1: 'Orbital mechanics challenges in CTFs, explained',
  lead:
    'Orbital mechanics is the maths of how satellites move. In a CTF, you work out where a satellite is, when it passes over a ground station or how to move it, and the answer leads to the flag.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner to insane'],
    ['You work with', 'Orbit data, times and coordinates'],
    ['Main skills', 'Maths, basic physics, Python'],
    ['In Beyond the Earth', 'Yes, one of the nine categories'],
  ],
  sections: [
    {
      id: 'what-is-it',
      title: 'What is orbital mechanics?',
      blocks: [
        {
          type: 'p',
          text: 'A satellite in orbit is always falling toward Earth, but it moves sideways so fast that it keeps missing. Orbital mechanics describes that motion: the path, the speed and the time one lap takes.',
        },
        { type: 'p', text: 'Satellites are grouped by how high they fly:' },
        {
          type: 'table',
          head: ['Orbit', 'Height above Earth', 'Example'],
          rows: [
            ['Low Earth orbit (LEO)', 'Below 2,000 km', 'The International Space Station, at about 400 km, which goes round Earth about every 90 minutes'],
            ['Medium Earth orbit (MEO)', 'About 2,000 to 35,500 km', 'Navigation satellites such as GPS and Galileo'],
            ['Geostationary orbit (GEO)', '35,786 km, above the equator', 'Communication satellites that seem to stay still in the sky'],
          ],
        },
        {
          type: 'figure',
          figure: 'orbit-types',
          caption: 'Not to scale. The higher the orbit, the longer one lap takes.',
        },
      ],
    },
    {
      id: 'in-a-ctf',
      title: 'What an orbital mechanics challenge looks like',
      blocks: [
        {
          type: 'p',
          text: 'You get orbit data, times or a simulator and a short story, and the flag is the answer to a question about the orbit. In Beyond the Earth, **every challenge is online**, so all you need is your own computer.',
        },
        { type: 'p', text: 'New to CTFs? [What is a CTF?](/what-is-a-ctf) explains how the game works: flags, points, teams and rules.' },
        { type: 'p', text: 'These are the common types of orbit challenge:' },
        {
          type: 'table',
          head: ['Type', 'What you get', 'What you do'],
          rows: [
            ['Where is it?', 'Orbit data for a satellite and a time', 'Work out where the satellite was at that moment, as latitude and longitude'],
            ['When does it pass?', 'A satellite and a ground station location', 'Find when the satellite rises above the horizon and how high it climbs'],
            ['Read the elements', 'A TLE or another orbit file', 'Read the fields, check the checksum and work out the orbit\'s height or period'],
            ['Coordinate frames', 'Positions in a space reference frame', 'Convert them to points on Earth, or the other way round'],
            ['Plan a move', 'A simulated satellite and a fuel limit', 'Plan the engine burns to reach a new orbit without running out of fuel'],
            ['Find the object', 'A list of orbits and a clue', 'Match the clue to the right object in a catalogue'],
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
            '**Orbital elements:** six numbers that describe an orbit, such as its size, its shape (how stretched it is) and its tilt to the equator, called inclination.',
            '**TLE (two-line element set):** a compact text format, two lines of 69 characters, that describes one satellite\'s orbit at a given time. CelesTrak publishes TLEs and explains the format.',
            '**SGP4:** the standard model that turns a TLE into a position and speed at any time. Positions from TLEs are good estimates, not exact values.',
            '**Ground track:** the line a satellite traces on the map below it as Earth turns underneath.',
            '**Pass:** the time a satellite is above the horizon for a ground station, from rise to set. A low satellite is in view for only minutes at a time.',
            '**Delta-v:** the change in speed a manoeuvre needs. It works like the fuel budget of space travel.',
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
            'Algebra and trigonometry, and comfort with angles in degrees and radians.',
            'Basic physics: speed, acceleration and gravity.',
            'Time: UTC, time zones and date formats.',
            'Coordinates: latitude, longitude and altitude, and the idea of different reference frames.',
            '**Python**, to load orbit data, run the maths and plot results.',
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
            ['Easy', 'Read a TLE and find the satellite\'s catalogue number, or the time the data refers to.'],
            ['Medium', 'Find where a satellite was at a given time, or when it next passes over a city.'],
            ['Hard', 'Convert between reference frames, or work out which of several objects matches a set of observations.'],
            ['Insane', 'Plan a series of manoeuvres in a simulator to reach a target orbit on a strict fuel budget.'],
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
            ['[CelesTrak](https://celestrak.org/)', 'Publishes orbit data (TLEs) for tracked objects, with clear documentation of the formats.'],
            ['[Skyfield](https://rhodesmill.org/skyfield/)', 'A free Python library that predicts satellite positions from TLE data, along with rise and set times.'],
            ['[Gpredict](https://github.com/csete/gpredict)', 'A free, open-source app that tracks satellites in real time and predicts upcoming passes over your location.'],
            ['[GMAT](https://software.nasa.gov/software/GSC-19640-1)', 'NASA\'s free, open-source software for space mission design, used for real missions and for teaching.'],
            ['Python with NumPy', 'For the maths, and for plotting orbits and ground tracks.'],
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
            'Learn the main orbit types (LEO, MEO and GEO) and what an orbital period is.',
            'Download a TLE from CelesTrak and read each field by hand, using its format guide.',
            'Install Skyfield and print where the International Space Station is right now.',
            'Use Gpredict or Skyfield to find the next passes over your city.',
            'Learn what a Hohmann transfer is: the classic two-burn move between two circular orbits.',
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
          text: 'Predicting where satellites are from public orbit data is a common hobby for astronomers and radio amateurs. When a challenge asks you to move a satellite, it gives you a simulator or a system set up for the event. **Never try to send commands to any other spacecraft.**',
        },
      ],
    },
  ],
  inEvent:
    'Orbital mechanics is one of the nine challenge categories in Null Origin: Beyond the Earth, the free CyberHx space CTF. Every challenge is online, so all you need is your computer. Practise the skills on this page, then use them in the 12-hour qualifier.',
  faq: [
    {
      q: 'What is an orbital mechanics challenge in a CTF?',
      a: 'A puzzle about how satellites move. You use orbit data, times and coordinates to find where a satellite is, when it passes over a place or how to move it, and the answer leads to the flag.',
    },
    {
      q: 'Do I need to be good at physics?',
      a: 'School-level maths and physics are enough to start. Libraries such as Skyfield do the heavy calculations, and you learn the rest as you solve challenges.',
    },
    {
      q: 'What is a TLE?',
      a: 'A two-line element set: a text format of two 69-character lines that describes one satellite\'s orbit at a given moment. Used with the SGP4 model, it gives the satellite\'s position and speed.',
    },
    {
      q: 'How long does a satellite take to go round Earth?',
      a: 'It depends on the height. The International Space Station, at about 400 km, takes about 90 minutes. A geostationary satellite, at 35,786 km, takes 23 hours 56 minutes, the same time Earth takes to turn once, so it seems to stay over one spot.',
    },
    {
      q: 'Is it legal to track satellites?',
      a: 'Predicting satellite positions from public orbit data is a common hobby for astronomers and radio amateurs. Sending commands to a spacecraft you do not operate is never allowed.',
    },
    {
      q: 'Is orbital mechanics part of Beyond the Earth?',
      a: 'Yes. Orbital mechanics is one of the nine categories of Null Origin: Beyond the Earth. The free 12-hour online qualifier is on Saturday 27 February 2027, from 04:30 to 16:30 UTC.',
    },
  ],
  sources: [
    { title: 'Where and why we whizz around Earth, ESA', url: 'https://www.esa.int/ESA_Multimedia/Images/2024/12/Where_and_why_we_whizz_around_Earth' },
    { title: 'Types of orbits, ESA', url: 'https://www.esa.int/Our_Activities/Space_Transportation/Types_of_orbits' },
    { title: 'Orbits (geostationary and low Earth orbits), ESA', url: 'https://www.esa.int/Applications/Connectivity_and_Secure_Communications/Orbits' },
    { title: 'Orbits, NASA Earthdata', url: 'https://earthdata.nasa.gov/learn/earth-observation-data-basics/orbits' },
    { title: 'International Space Station facts and figures, NASA', url: 'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/' },
    { title: 'Two-Line Element Set Format FAQ, CelesTrak', url: 'https://celestrak.org/columns/v04n03/' },
    { title: 'Earth satellites, Skyfield documentation', url: 'https://rhodesmill.org/skyfield/earth-satellites.html' },
    { title: 'General Mission Analysis Tool (GMAT), NASA', url: 'https://software.nasa.gov/software/GSC-19640-1' },
  ],
};

export default page;
