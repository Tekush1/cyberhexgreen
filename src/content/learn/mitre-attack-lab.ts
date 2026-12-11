import type { LearnGuide } from './types';

const guide: LearnGuide = {
  path: '/mitre-attack-lab',
  metaTitle: 'MITRE ATT&CK Lab: Framework, Tactics and Safe Practice',
  description:
    'What is MITRE ATT&CK? Learn its tactics, techniques, matrix and Navigator in easy English, and how to practise safely in a MITRE ATT&CK lab.',
  keywords: [
    'MITRE ATT&CK lab',
    'MITRE ATT&CK framework',
    'what is MITRE ATT&CK',
    'MITRE ATT&CK meaning',
    'MITRE ATT&CK matrix',
    'MITRE ATT&CK tactics and techniques',
    'MITRE ATT&CK techniques',
    'MITRE ATT&CK navigator',
    'MITRE ATT&CK practice',
    'MITRE ATT&CK for beginners',
  ],
  h1: 'MITRE ATT&CK Lab: Learn the Framework and Practise It Safely',
  lead:
    'A MITRE ATT&CK lab is a safe place to practise security skills and link each step to ATT&CK. MITRE ATT&CK is a free, public knowledge base of the tactics and techniques that real attackers use.',
  updated: '2026-12-11',
  facts: [
    ['Made by', 'MITRE, a not-for-profit'],
    ['Cost to use', 'Free for anyone'],
    ['Enterprise tactics', '15 (ATT&CK v20)'],
    ['Matrices', 'Enterprise, Mobile, ICS'],
  ],
  sections: [
    {
      id: 'what-is-mitre-attack',
      title: 'What is MITRE ATT&CK? The framework in simple words',
      blocks: [
        {
          type: 'p',
          text: 'MITRE ATT&CK is a knowledge base: a large, organised collection of facts. It describes how real attackers behave, based on attacks that people have actually seen.',
        },
        {
          type: 'p',
          text: 'ATT&CK stands for **Adversarial Tactics, Techniques, and Common Knowledge**. An adversary is an attacker. So ATT&CK is shared knowledge about how attackers work.',
        },
        {
          type: 'p',
          text: 'It is made by MITRE, a not-for-profit organisation. ATT&CK is open to any person or organisation, at no charge. You can read all of it at [attack.mitre.org](https://attack.mitre.org).',
        },
        {
          type: 'p',
          text: 'People call it a **framework** because it gives everyone the same structure and the same names. When one team writes “T1566”, every other team knows it means Phishing.',
        },
        {
          type: 'p',
          text: 'Learn this shared language first. Then the notes from your MITRE ATT&CK lab will make sense to any security team.',
        },
      ],
    },
    {
      id: 'tactics-and-techniques',
      title: 'MITRE ATT&CK tactics and techniques explained',
      blocks: [
        {
          type: 'p',
          text: 'ATT&CK sorts attacker behaviour into levels, from the big goal down to real examples. Four words are enough to start.',
        },
        {
          type: 'list',
          items: [
            "**Tactic:** the attacker's goal, the “why”. Example: get into a network.",
            '**Technique:** one way to reach that goal, the “how”. Example: phishing, which means tricking people with fake messages.',
            '**Sub-technique:** a more specific version of a technique. Example: phishing that uses a link.',
            '**Procedure:** a record of how a real attacker group used a technique.',
          ],
        },
        {
          type: 'p',
          text: 'Every tactic, technique and sub-technique has an ID, which is a short code. Here is one real example from the Enterprise matrix:',
        },
        {
          type: 'table',
          head: ['Level', 'ID', 'Name', 'ID pattern'],
          rows: [
            ['Tactic', 'TA0001', 'Initial Access', 'TA + 4 digits'],
            ['Technique', 'T1566', 'Phishing', 'T + 4 digits'],
            ['Sub-technique', 'T1566.002', 'Spearphishing Link', 'Technique ID + dot + 3 digits'],
          ],
        },
        {
          type: 'p',
          text: 'So T1566.002 is a sub-technique of T1566, and T1566 sits under the Initial Access tactic. Some techniques belong to more than one tactic.',
        },
      ],
    },
    {
      id: 'enterprise-tactics',
      title: 'The 15 MITRE ATT&CK Enterprise tactics',
      blocks: [
        {
          type: 'p',
          text: "The Enterprise matrix covers attacks on company networks and computers. In ATT&CK v20, released on 13 October 2026, it has 15 tactics. The table describes each one only by the attacker's goal.",
        },
        {
          type: 'table',
          head: ['ID', 'Tactic', "The attacker's goal"],
          rows: [
            ['TA0043', 'Reconnaissance', 'Gather information to plan the attack.'],
            ['TA0042', 'Resource Development', 'Set up what the attack needs, such as accounts or servers.'],
            ['TA0001', 'Initial Access', 'Get into the target network.'],
            ['TA0002', 'Execution', 'Run their own harmful code on a system.'],
            ['TA0003', 'Persistence', 'Keep their access over time.'],
            ['TA0004', 'Privilege Escalation', 'Get higher permissions, such as admin rights.'],
            ['TA0005', 'Stealth', 'Hide their actions so they look like normal activity.'],
            ['TA0112', 'Defense Impairment', 'Break security tools so defenders cannot see or trust what is happening.'],
            ['TA0006', 'Credential Access', 'Steal account names and passwords.'],
            ['TA0007', 'Discovery', 'Learn about the systems and network around them.'],
            ['TA0008', 'Lateral Movement', 'Move from one system to others in the network.'],
            ['TA0009', 'Collection', 'Gather the data they want.'],
            ['TA0011', 'Command and Control', 'Talk to hacked systems so they can control them.'],
            ['TA0010', 'Exfiltration', 'Steal data out of the network.'],
            ['TA0040', 'Impact', 'Disrupt, change or destroy systems and data.'],
          ],
        },
        {
          type: 'p',
          text: 'The table follows the order of the matrix columns. Real attacks do not always follow this order, and an attack may skip some tactics.',
        },
        {
          type: 'p',
          text: 'Older guides show a tactic called **Defense Evasion** instead. In April 2026 (ATT&CK v19), MITRE split it into two tactics: Stealth and Defense Impairment.',
        },
      ],
    },
    {
      id: 'matrix-and-navigator',
      title: 'The MITRE ATT&CK matrix and the ATT&CK Navigator',
      blocks: [
        {
          type: 'p',
          text: 'ATT&CK shows its content as a matrix, which is a big table. Each column is a tactic. Under each tactic, you see the techniques that can reach that goal.',
        },
        {
          type: 'p',
          text: 'There are three matrices, one for each type of technology:',
        },
        {
          type: 'table',
          head: ['Matrix', 'What it covers', 'Tactics'],
          rows: [
            ['Enterprise', 'Company networks: Windows, macOS and Linux computers, cloud services, network devices, containers and more', '15'],
            ['Mobile', 'Android and iOS devices, such as phones', '12'],
            ['ICS', 'Industrial control systems: computers that control machines, for example in factories', '12'],
          ],
        },
        {
          type: 'p',
          text: 'If you practise on Windows or Linux machines, start with the Enterprise matrix.',
        },
        {
          type: 'p',
          text: "The [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/) is MITRE's free web tool for exploring and annotating ATT&CK matrices. Annotating means adding your own marks and notes.",
        },
        {
          type: 'list',
          items: [
            'Colour techniques, give them a score or add a comment.',
            'Save your work as a **layer**: your own custom view of the matrix.',
            'Show detection coverage, plan red team and blue team exercises, or mark what you have practised.',
          ],
        },
        {
          type: 'p',
          text: 'The Navigator is open source, so anyone can use it without paying.',
        },
      ],
    },
    {
      id: 'who-uses-mitre-attack',
      title: 'Who uses MITRE ATT&CK, and why',
      blocks: [
        {
          type: 'p',
          text: 'Companies, governments and security vendors all build on ATT&CK. Each team uses it in its own way:',
        },
        {
          type: 'table',
          head: ['Who', 'What they use ATT&CK for'],
          rows: [
            ['Red teams (testers who act like attackers, with permission)', 'Plan tests that copy the behaviour of real attacker groups.'],
            ['Blue teams and SOC analysts (defenders who watch systems for attacks)', 'Check which techniques they can detect, and find the gaps.'],
            ['Threat intelligence teams (people who study attackers)', 'Describe and compare what attacker groups do, in one shared language.'],
            ['Security engineers and managers', 'Assess their defences and decide what to improve next.'],
            ['Students and CTF players', 'Learn how the steps of a real attack fit together.'],
          ],
        },
        {
          type: 'p',
          text: 'For defenders, the key idea is **detection coverage**: which attacker techniques their tools can spot. A coloured matrix makes the gaps easy to see.',
        },
      ],
    },
    {
      id: 'mitre-attack-practice',
      title: 'MITRE ATT&CK practice: how to use a lab safely',
      blocks: [
        {
          type: 'p',
          text: 'A MITRE ATT&CK lab is not one single product. It is any safe setup where you practise and map each step to ATT&CK. To map a step means to write down its tactic and technique.',
        },
        {
          type: 'p',
          text: 'Your lab can be a CTF (Capture The Flag), which is a legal hacking game. It can also be a practice machine that is weak on purpose, running on your own computer.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Pick a legal target: a CTF challenge, or a practice machine you run yourself.',
            'Read the 15 Enterprise tactics first, so you know the goals.',
            'As you work, write down each step and the tactic it belongs to.',
            'Find the matching technique on attack.mitre.org and note its ID, such as T1566.',
            'When you finish, check your coverage. Which tactics did you use, and which did you miss?',
            'Colour the techniques you practised in the ATT&CK Navigator, or keep a simple table.',
            'Think like a defender: for each step, ask what a defender could notice.',
            'Next time, choose a target that fills one of your gaps.',
          ],
        },
        {
          type: 'p',
          text: 'Do not try to cover every technique. Even MITRE advises against trying to reach 100% coverage. Steady progress matters more.',
        },
        {
          type: 'note',
          text: 'Use security tools and techniques only on systems you own or have written permission to test. You may also use them inside CTF and lab environments built for practice. Using them anywhere else can be a crime.',
        },
        {
          type: 'p',
          text: 'New to CTFs? Read [how to start CTF](/how-to-start-ctf). Then practise by mapping the steps in a few [CTF write-ups](/blog/writeups) to tactics.',
        },
      ],
    },
    {
      id: 'cyberhx-mitre-attack-lab',
      title: 'The CyberHx MITRE ATT&CK Lab',
      blocks: [
        {
          type: 'p',
          text: 'The [CyberHx MITRE ATT&CK Lab](https://pentestlab.cyberhx.com/mitre) is part of the CyberHx Pentest Lab. It helps you plan and record attack chains against the MITRE ATT&CK matrix, phase by phase. An attack chain is the ordered list of steps in an attack.',
        },
        {
          type: 'list',
          items: [
            '**Plan your chain:** add steps one at a time and file each one under one of six attack phases, such as Access & Discovery or Stealth & Evasion. The phases group the ATT&CK tactics.',
            '**Note your commands:** keep the commands you used with each step.',
            '**Save sessions:** save the whole session. You get unlimited sessions, saved to your account, on any device.',
            '**See your coverage:** coverage stats show which attack phases you have practised.',
            '**Pay once:** a one-time payment unlocks the lab for good.',
          ],
        },
        {
          type: 'p',
          text: 'It works with two other parts of the Pentest Lab. The [Tool Reference](https://pentestlab.cyberhx.com/tools) has ready-to-use commands for 30+ tools in 8 categories, and “Add to MITRE Lab” buttons.',
        },
        {
          type: 'p',
          text: 'The [practice targets](https://pentestlab.cyberhx.com/practice) page lists well-known practice machines that are weak on purpose. You run them yourself and track your own progress and notes. CyberHx links to each official project page and does not host them.',
        },
        {
          type: 'p',
          text: 'A simple routine: work on a practice target, then record your chain in the lab. To learn what each tool is for, read our guide to [pentest tools](/pentest-tools).',
        },
        {
          type: 'p',
          text: 'MITRE ATT&CK® is a registered trademark of The MITRE Corporation. CyberHx is not affiliated with MITRE.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'MITRE ATT&CK meaning: what does ATT&CK stand for?',
      a: 'ATT&CK stands for Adversarial Tactics, Techniques, and Common Knowledge. It is a free knowledge base from MITRE that describes how real attackers behave. Security teams use it as a shared language for attacks.',
    },
    {
      q: 'Is the MITRE ATT&CK framework free?',
      a: "Yes. MITRE says ATT&CK is open and available to any person or organisation at no charge. If you use it, follow MITRE's terms of use.",
    },
    {
      q: 'How many MITRE ATT&CK techniques are there?',
      a: 'ATT&CK v20 came out on 13 October 2026. Its Enterprise matrix has 15 tactics, 227 techniques and 479 sub-techniques. MITRE updates ATT&CK regularly, so check attack.mitre.org for the latest numbers.',
    },
    {
      q: 'What is the difference between a tactic and a technique in MITRE ATT&CK?',
      a: "A tactic is the attacker's goal, the “why”, such as Initial Access. A technique is one way to reach that goal, the “how”, such as Phishing (T1566). A sub-technique is a more specific version of a technique.",
    },
    {
      q: 'Why do some guides say Defense Evasion instead of Stealth?',
      a: 'In April 2026 (ATT&CK v19), MITRE split the Enterprise tactic Defense Evasion into two. The new tactics are Stealth (TA0005) and Defense Impairment (TA0112). Older guides and tools still use the old name, and the Mobile matrix still has Defense Evasion.',
    },
    {
      q: 'What is the MITRE ATT&CK Navigator used for?',
      a: "The ATT&CK Navigator is MITRE's free web tool for exploring and annotating ATT&CK matrices. You can colour techniques, add scores and comments, and save your view as a layer. Teams use it to show detection coverage and to plan red and blue team exercises.",
    },
    {
      q: 'MITRE ATT&CK for beginners: where should I start?',
      a: "Start with the 15 Enterprise tactics, because each one is just an attacker's goal. Then map the steps of a CTF or practice machine to those tactics. You do not need to learn every technique by heart.",
    },
    {
      q: 'Is it legal to practise MITRE ATT&CK techniques?',
      a: 'Yes, but only on systems you own or have written permission to test. CTF and lab environments built for practice are also fine. Using these techniques anywhere else can be a crime.',
    },
    {
      q: 'Do I need a paid lab to practise MITRE ATT&CK?',
      a: 'No. ATT&CK and the ATT&CK Navigator are free, and you can keep your notes in a simple table. The CyberHx MITRE ATT&CK Lab is one option. It keeps your attack chains, commands and coverage stats in one place, for a one-time payment.',
    },
    {
      q: 'Is the CyberHx MITRE ATT&CK Lab made by MITRE?',
      a: 'No. The lab is made by CyberHx, and CyberHx is not affiliated with MITRE. MITRE ATT&CK® is a registered trademark of The MITRE Corporation.',
    },
  ],
  cta: {
    title: 'Map your practice to MITRE ATT&CK',
    text: 'Plan and record your attack chains, keep the commands you used and see which attack phases you have practised. One-time payment, unlocked for good.',
    primary: { label: 'Open the MITRE ATT&CK Lab', href: 'https://pentestlab.cyberhx.com/mitre' },
    secondary: { label: 'Browse the Tool Reference', href: 'https://pentestlab.cyberhx.com/tools' },
  },
  sources: [
    { title: 'MITRE ATT&CK: Enterprise tactics', url: 'https://attack.mitre.org/tactics/enterprise/' },
    { title: 'MITRE ATT&CK: Enterprise matrix', url: 'https://attack.mitre.org/matrices/enterprise/' },
    { title: 'MITRE ATT&CK: Mobile matrix', url: 'https://attack.mitre.org/matrices/mobile/' },
    { title: 'MITRE ATT&CK: ICS matrix', url: 'https://attack.mitre.org/matrices/ics/' },
    { title: 'MITRE ATT&CK: Phishing, technique T1566', url: 'https://attack.mitre.org/techniques/T1566/' },
    { title: 'MITRE ATT&CK: Updates, October 2026 (v20)', url: 'https://attack.mitre.org/resources/updates/updates-october-2026/' },
    { title: 'MITRE ATT&CK: Updates, April 2026 (v19)', url: 'https://attack.mitre.org/resources/updates/updates-april-2026/' },
    { title: 'MITRE ATT&CK home page', url: 'https://attack.mitre.org/' },
    { title: 'MITRE ATT&CK: Frequently asked questions', url: 'https://attack.mitre.org/resources/faq/' },
    { title: 'MITRE ATT&CK: Get started', url: 'https://attack.mitre.org/resources/' },
    { title: 'MITRE ATT&CK: Data and tools', url: 'https://attack.mitre.org/resources/attack-data-and-tools/' },
    { title: 'MITRE: ATT&CK Navigator on GitHub', url: 'https://github.com/mitre-attack/attack-navigator' },
    {
      title: 'MITRE: Finding Cyber Threats with ATT&CK-Based Analytics (2017)',
      url: 'https://www.mitre.org/sites/default/files/2023-08/16-3713-finding-cyber-threats-with-attack-based-analytics.pdf',
    },
    { title: 'MITRE: Who we are', url: 'https://www.mitre.org/who-we-are' },
  ],
};

export default guide;
