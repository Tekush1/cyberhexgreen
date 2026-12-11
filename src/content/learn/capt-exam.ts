import type { LearnGuide } from './types';

const guide: LearnGuide = {
  path: '/capt-exam',
  metaTitle: 'CAPT Exam: Format, Syllabus, Passing Score, Cost | CyberHx',
  description: 'How the CAPT exam by CyberHx works: 14 daily lab assessments, then a 6-hour final exam. See the syllabus, 70/100 pass mark, cost and how to prepare.',
  keywords: [
    'CAPT exam',
    'CAPT certification',
    'CAPT exam format',
    'CAPT exam passing score',
    'CAPT certification cost',
    'how to prepare for the CAPT exam',
    'CAPT exam syllabus',
    'CyberHx CAPT',
    'Certified Associate Penetration Tester',
  ],
  h1: 'CAPT exam: format, syllabus and how to prepare',
  lead: 'The CAPT exam is how you earn CAPT (Certified Associate Penetration Tester), a beginner certification by CyberHx. You complete 14 daily lab assessments, then score 70 or more out of 100 in a 6-hour final exam.',
  updated: '2026-12-11',
  facts: [
    ['Level', 'Beginner'],
    ['Price', 'USD 149, 1 year of access'],
    ['Format', '14 daily labs, then a 6-hour exam'],
    ['Pass mark', '70 out of 100'],
  ],
  sections: [
    {
      id: 'what-is-the-capt-exam',
      title: 'What is the CAPT exam?',
      blocks: [
        { type: 'p', text: 'This page is about CAPT, the Certified Associate Penetration Tester certification by CyberHx.' },
        { type: 'p', text: "CAPT is a beginner-level certification in penetration testing. Penetration testing, or pentesting, means finding security weaknesses in a system, with the owner's permission, so they can be fixed." },
        { type: 'p', text: 'The CAPT exam has two parts. Part 1 is 14 daily hands-on assessments. Part 2 is a 6-hour final exam. This is the full path:' },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Enroll** in CAPT on the CyberHx Pentest Lab.',
            '**Part 1:** complete 14 daily assessments, one a day.',
            '**14 of 14 complete:** finishing every day unlocks the final exam.',
            '**Part 2:** take the 6-hour final exam.',
            '**CAPT certified:** score 70 or more out of 100.',
          ],
        },
      ],
    },
    {
      id: 'capt-exam-syllabus',
      title: 'CAPT exam syllabus: the 14 daily assessments',
      blocks: [
        { type: 'p', text: 'Part 1 covers 14 topics, one per day, in the order below. Each day you do three things:' },
        {
          type: 'list',
          items: [
            'Study the module and pass its quiz with at least 70%.',
            'Open your own lab machine and capture the flag. A flag is a secret piece of text hidden in the lab. Finding it proves you solved the task.',
            'Upload a short pentest report as a PDF.',
          ],
        },
        {
          type: 'table',
          head: ['Day', 'Topic', 'What you practise'],
          rows: [
            ['1', 'Reconnaissance and information gathering', 'Collecting facts about a target before testing it: OSINT (public information), DNS enumeration (domain names and records), port scanning (open network services) and service fingerprinting (which software runs on them).'],
            ['2', 'Web server misconfigurations', 'Spotting unsafe server settings: directory listing (a folder shows all its files), default credentials (factory passwords nobody changed), information leakage (private details shown) and HTTP method testing (which kinds of web requests are allowed).'],
            ['3', 'SQL injection fundamentals', 'Finding where text typed into a website can change a database query. SQL is a language many databases use.'],
            ['4', 'Cross-site scripting (XSS)', "Finding where a website shows user input as code that runs in other visitors' browsers."],
            ['5', 'Command injection', "Finding where user input reaches a command that the server's operating system runs."],
            ['6', 'Authentication bypass and broken access control', 'Checking that logins and permissions protect data: IDOR (data shown without checking it is yours), forced browsing (hidden but unprotected pages) and JWT weaknesses (flaws in a common login token).'],
            ['7', 'Server-side request forgery (SSRF)', 'Finding where a server can be made to send requests it should not, for example to internal systems.'],
            ['8', 'File upload vulnerabilities', 'Checking that a website handles uploaded files safely.'],
            ['9', 'Server-side template injection (SSTI)', 'Finding where user input becomes part of a page template on the server. A template is a pattern the server fills in to build pages.'],
            ['10', 'Credential reuse and lateral movement', 'How one leaked password can open other accounts (credential reuse), and how access spreads across a network (lateral movement).'],
            ['11', 'Linux privilege escalation', 'How a normal user on a Linux system can gain full admin (root) rights through weak settings or flaws.'],
            ['12', 'Sensitive data exposure and secrets', 'Finding passwords, secret keys and private data left where others can see them.'],
            ['13', 'Chaining vulnerabilities for maximum impact', 'Joining several small weaknesses into one serious attack path.'],
            ['14', 'Pentest reporting and professional write-up', 'Writing a clear report: report structure, CVSS scoring (a standard severity score), impact statements (what could go wrong) and remediation advice (how to fix it).'],
          ],
        },
        { type: 'note', text: '**Stay legal.** Use security tools and techniques only on systems you own, systems you have written permission to test, or inside CTF (Capture The Flag) and lab environments built for practice. Your CAPT lab machines are built for this. Testing other systems without permission can be a crime.' },
      ],
    },
    {
      id: 'daily-clock-and-rules',
      title: 'The daily 24-hour clock and rules',
      blocks: [
        { type: 'p', text: 'Part 1 of the CAPT exam runs on a clock. Learn these rules before you open Day 1.' },
        {
          type: 'list',
          items: [
            '**One a day, in order.** You complete one assessment a day. You cannot skip ahead.',
            '**Your own 24-hour clock.** Each assessment has its own 24 hours, starting the moment it opens for you. There is no fixed time of day.',
            '**When the next day opens.** You must pass the current day, and 24 hours must have gone by since that day opened.',
            '**If your 24 hours run out.** You restart that day with a fresh 24-hour clock and a new lab with a new flag. Your quiz pass is kept.',
            '**Keep your streak.** Your streak is your run of completed days. If the next day is available and you do not complete it within 24 hours, your progress resets to Day 1.',
            '**A permanent checkpoint.** Once all 14 days are complete, your streak can never reset.',
            '**The lab runs 1 hour at a time.** If it ends, launch it again. Your 24-hour day clock keeps running.',
          ],
        },
        { type: 'p', text: '**Example:** Day 3 opens for you at 9:15 pm. It is due by 9:15 pm the next day, in your own time zone.' },
      ],
    },
    {
      id: 'daily-report',
      title: 'What to put in each daily report',
      blocks: [
        { type: 'p', text: 'Each day ends with a short pentest report, uploaded as a PDF. A pentest report tells the system owner what you found and how to fix it. Your report must contain four parts:' },
        {
          type: 'list',
          items: [
            '**Findings and severity:** what the weakness is, and how serious it is (for example Low, Medium, High or Critical).',
            '**Steps to reproduce:** the steps someone else would follow to see the same issue.',
            '**Evidence:** screenshots that prove what you found.',
            '**Remediation:** how the owner can fix the problem.',
          ],
        },
        { type: 'p', text: 'Day 14 is all about reporting, including CVSS scoring. CVSS (Common Vulnerability Scoring System) is a standard way to rate how serious a weakness is. It gives a score from 0 to 10.' },
        { type: 'p', text: 'Tip: write the report and take screenshots as you work, not at the end.' },
      ],
    },
    {
      id: 'final-exam',
      title: 'Part 2: the 6-hour final exam',
      blocks: [
        { type: 'p', text: 'The final exam unlocks when all 14 daily assessments are complete. It lasts 6 hours and has four sections, worth 100 points in total.' },
        {
          type: 'table',
          head: ['Section', 'Points', 'Suggested time', 'What it tests'],
          rows: [
            ['Vulnerability chain', '30', '2 hours', 'One target, end to end: a multi-step attack path that ties the 14 assessments together. You get partial credit for each step.'],
            ['Live industry challenge', '30', '1.5 hours', 'A simulated company environment with unknown issues and no hints. It is scored by flags.'],
            ['Theory', '20', '1 hour', 'Multiple-choice questions built on scenarios. They cover methodology (how a pentest is planned and done), severity scoring, remediation, ethics and law.'],
            ['Speed test', '20', '1.5 hours', 'Four timed challenges on live servers. The longer you take, the fewer points you get.'],
          ],
        },
        { type: 'p', text: 'The suggested times add up to the full 6 hours.' },
      ],
    },
    {
      id: 'passing-score',
      title: 'CAPT exam passing score and attempts',
      blocks: [
        { type: 'p', text: 'The pass mark is **70 out of 100**. Score 70 or more in the final exam, and you are CAPT certified.' },
        { type: 'p', text: 'You have **two attempts** in total. If both attempts fail, the enrollment ends. To try again, you buy CAPT again and restart.' },
        { type: 'p', text: 'This is separate from the module quizzes in Part 1, which each need at least 70%.' },
      ],
    },
    {
      id: 'how-to-prepare',
      title: 'How to prepare for the CAPT exam',
      blocks: [
        { type: 'p', text: 'These habits help you in both parts of the CAPT exam:' },
        {
          type: 'list',
          items: [
            "**Study each module first.** Read the whole module before you start the day's lab work.",
            '**Keep notes.** Write down what you learn each day. Read your notes again before the final exam.',
            '**Practise writing short reports.** Use the four parts every time. [CTF write-ups](/blog/writeups) show how others explain their work.',
            '**Plan your daily time.** Keep free time for each day, because the 24-hour clock keeps running.',
            '**Plan your 6 hours.** Use the suggested times: 2 hours for the vulnerability chain, 1.5 for the live challenge, 1 for theory and 1.5 for the speed test.',
            '**Rest well.** Sleep properly before the final exam, because it lasts 6 hours.',
            '**Read the brief carefully.** Read every task brief to the end before you start. Check what you must find and what you must submit.',
          ],
        },
        { type: 'p', text: 'Want more practice? [Pentest tools](/pentest-tools) explains what the common tools are for. [Practice targets](https://pentestlab.cyberhx.com/practice) lists well-known practice machines that you run yourself. If flags are new to you, read [How to start CTF](/how-to-start-ctf).' },
      ],
    },
    {
      id: 'cost-and-what-you-get',
      title: 'CAPT certification cost and what you get',
      blocks: [
        { type: 'p', text: 'CAPT costs **USD 149**, with **1 year of access**. You buy it and take it on the [CyberHx Pentest Lab](https://pentestlab.cyberhx.com/capt).' },
        {
          type: 'list',
          items: [
            '14 study modules, each with a quiz',
            '14 daily hands-on lab assessments',
            'The 6-hour final exam, with two attempts in total',
            'XP (experience points) for each module quiz you pass, so you climb the ranks',
            'After you pass: the CAPT badge on your Pentest Lab profile',
            'A certificate sent by email, which anyone can verify on creds.cyberhx.com',
          ],
        },
        { type: 'p', text: 'For an overview of the certification, see [CAPT certification](/capt).' },
      ],
    },
  ],
  faq: [
    {
      q: 'What is CyberHx CAPT?',
      a: 'CyberHx CAPT is the Certified Associate Penetration Tester certification by CyberHx. It is a beginner-level, hands-on certification in penetration testing. You take it on the CyberHx Pentest Lab.',
    },
    {
      q: 'What is the CAPT exam format?',
      a: 'The CAPT exam has two parts. Part 1 is 14 daily assessments, each with a module quiz, a lab flag and a short PDF report. Part 2 is a 6-hour final exam with four sections worth 100 points.',
    },
    {
      q: 'What is the passing score for the CAPT exam?',
      a: 'You need 70 or more out of 100 in the CAPT final exam. The points come from four sections: vulnerability chain (30), live industry challenge (30), theory (20) and speed test (20).',
    },
    {
      q: 'How much does the CAPT certification cost?',
      a: 'CAPT costs USD 149, with 1 year of access. It includes 14 study modules with quizzes, 14 daily lab assessments and the 6-hour final exam.',
    },
    {
      q: 'How long does the CAPT exam take?',
      a: 'Part 1 has 14 assessments, one a day, so it takes about two weeks. It takes longer if you restart a day or your progress resets. Part 2, the CAPT final exam, lasts 6 hours.',
    },
    {
      q: 'What happens if I miss a day in CAPT?',
      a: "If a day's 24 hours run out, you restart that day. You get a fresh clock, a new lab and a new flag, and your quiz pass is kept. If the next day is available and you do not complete it within 24 hours, your progress resets to Day 1. After all 14 days are complete, your progress can never reset.",
    },
    {
      q: 'How many attempts do I get at the CAPT final exam?',
      a: 'You get two attempts at the CAPT final exam in total. If both attempts fail, your enrollment ends. To try again, you buy CAPT again and restart.',
    },
    {
      q: 'Is CAPT for beginners?',
      a: 'Yes. CAPT is a beginner-level certification by CyberHx. Each day has a study module, a quiz and a lab, so you learn and practise each topic.',
    },
    {
      q: 'How do I verify a CAPT certificate?',
      a: 'When you pass CAPT, the certificate is emailed to you. Anyone can verify it on creds.cyberhx.com. You also get the CAPT badge on your Pentest Lab profile.',
    },
  ],
  cta: {
    title: 'Ready to start CAPT?',
    text: 'Enroll on the CyberHx Pentest Lab and begin with the first study module. CAPT costs USD 149, with 1 year of access.',
    primary: { label: 'Start CAPT', href: 'https://pentestlab.cyberhx.com/capt' },
    secondary: { label: 'CAPT certification overview', href: '/capt' },
  },
  sources: [
    { title: 'Common Vulnerability Scoring System version 4.0: Specification Document', url: 'https://www.first.org/cvss/specification-document' },
  ],
  howToSteps: [
    { name: 'Enroll in CAPT', text: 'Buy CAPT on the CyberHx Pentest Lab for USD 149, with 1 year of access.' },
    { name: 'Part 1: complete 14 daily assessments', text: 'Each day, pass the module quiz with at least 70%, capture the flag in your own lab machine and upload a short PDF report.' },
    { name: 'Finish 14 of 14', text: 'Completing all 14 daily assessments unlocks the final exam.' },
    { name: 'Part 2: take the 6-hour final exam', text: 'Work through four sections worth 100 points: vulnerability chain, live industry challenge, theory and speed test.' },
    { name: 'Get CAPT certified', text: 'Score 70 or more out of 100. You get the CAPT badge on your Pentest Lab profile and your certificate by email.' },
  ],
};

export default guide;
