import type { CategoryPageData } from './categories/types';

/* /bug-bounty-roadmap: a beginner's roadmap to bug bounty hunting, laid out like /what-is-a-ctf (src/pages/BugBountyRoadmapPage.tsx).
   Rules (same as src/content/categories): simple English; concepts only (no commands, payloads, exploit steps or real-world
   attack guidance); no invented numbers; every fact checkable in the sources list. Not legal or tax advice.
   Keywords from Google suggestions (India, Dec 2026): "bug bounty roadmap", "bug bounty roadmap 2027", "how to start bug bounty
   for beginners", "bug bounty for beginners", "what is bug bounty in cyber security", "how to become a bug bounty hunter",
   "bug bounty platforms for beginners", "bug bounty programs in india", "bug bounty platforms in india", "bug bounty salary in india". */

const page: CategoryPageData = {
  slug: 'bug-bounty-roadmap',
  metaTitle: 'Bug Bounty Roadmap 2027: How to Start for Beginners',
  description:
    'A step-by-step bug bounty roadmap for beginners anywhere: skills, free labs, the law in the US, UK, EU and India, platforms, your first report and earnings.',
  keywords: [
    'bug bounty roadmap',
    'bug bounty roadmap 2027',
    'bug bounty roadmap for beginners',
    'how to start bug bounty',
    'how to start bug bounty for beginners',
    'bug bounty for beginners',
    'what is bug bounty in cyber security',
    'how to become a bug bounty hunter',
    'bug bounty platforms for beginners',
    'bug bounty programs in india',
    'bug bounty platforms in india',
    'bug bounty salary in india',
    'is bug bounty legal',
    'is bug bounty legal in india',
    'bug bounty program',
    'how to get into bug bounty',
  ],
  h1: 'Bug bounty roadmap for beginners (2027)',
  lead:
    'A **bug bounty** is a reward a company pays you for finding and reporting a security bug in its systems, inside rules it publishes. This roadmap takes you from zero to your first valid report in seven steps: the skills to learn, where to practise for free, the rules and the law (including India), how to choose a platform, how to hunt and how to write a report that gets accepted. It is written for hunters everywhere, with the law explained for the USA, the UK, the European Union and India.',
  updated: '2026-12-12',
  facts: [
    ['Main skill', 'Web application security'],
    ['Cost to start', 'Free: labs and public programs'],
    ['You are paid for', 'Each valid, new, in-scope bug'],
    ['First step', 'Learn how the web works'],
  ],
  sections: [
    {
      id: 'what-is-bug-bounty',
      title: 'What is bug bounty in cyber security?',
      blocks: [
        {
          type: 'p',
          text: 'A **bug bounty program** is an open offer from an organisation: find a security flaw in the systems we list, report it to us privately, and we will reward you. The people who take part are called **bug bounty hunters** or security researchers. The program\'s published rules, called its **policy**, say what you may test, how, and what is not allowed.',
        },
        {
          type: 'p',
          text: 'You are paid per bug, not per hour. A report earns a reward only if it is valid, inside the program\'s scope and not already reported by someone else. On HackerOne, the amount depends on how serious the bug is and its impact.',
        },
        {
          type: 'p',
          text: 'Bug bounty is easy to confuse with three related things. This table shows how they differ:',
        },
        {
          type: 'table',
          head: ['', 'Who takes part', 'Paid?', 'What you test', 'Your permission'],
          rows: [
            ['**Bug bounty program**', 'Anyone who accepts the rules (public), or invited hunters (private)', 'Yes, per valid new bug', 'The company\'s real systems listed in scope', 'The program policy'],
            ['**Vulnerability disclosure program (VDP)**', 'Anyone', 'Usually no money; thanks or a hall of fame', 'The organisation\'s real systems in scope', 'The disclosure policy'],
            ['**Penetration test**', 'Testers hired for the job', 'Paid for the whole job ([see costs](/penetration-testing-cost))', 'The client\'s systems for a set time', 'A written contract'],
            ['**CTF competition**', 'Anyone who registers', 'Prizes for the top teams', 'Practice targets built to be attacked', 'The event rules ([what is a CTF?](/what-is-a-ctf))'],
          ],
        },
        {
          type: 'note',
          text: 'Only test what a program\'s scope allows. Testing someone else\'s system without their permission is illegal, even if you mean well.',
        },
      ],
    },
    {
      id: 'roadmap',
      title: 'The bug bounty roadmap at a glance',
      blocks: [
        {
          type: 'p',
          text: 'For most beginners, bug bounty starts with **web applications and their APIs**, so this roadmap is built around web security. Each step has a clear goal, and you can move to the next one when you reach it. Tap a step to jump to it.',
        },
        { type: 'figure', figure: 'bounty-roadmap', caption: 'The seven steps from complete beginner to your first valid bug report.' },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Learn how the web works**: HTTP, cookies, sessions, APIs and a little code.',
            '**Learn the common web vulnerabilities**: start with the OWASP Top 10:2025.',
            '**Practise legally**: free labs, practice apps and CTFs until you can find each bug type on purpose.',
            '**Learn the rules and the law**: scope, safe harbour, disclosure, and what the law says where you live (USA, UK, EU, India).',
            '**Choose a platform and a first program**: a vulnerability disclosure program or a wide-scope bounty.',
            '**Hunt with a method**: one application, one bug class at a time, with notes.',
            '**Write a clear report**: steps to reproduce, proof and real impact. Then repeat.',
          ],
        },
      ],
    },
    {
      id: 'step-1-web-basics',
      title: 'Step 1: Learn how the web works',
      blocks: [
        {
          type: 'p',
          text: 'You cannot find a flaw in something you do not understand. Before you look for bugs, make sure you can explain what happens between a browser and a server when you log in, open a page or click a button.',
        },
        {
          type: 'list',
          items: [
            '**Networking basics**: IP addresses, domains and DNS, ports, and what HTTPS (TLS) protects.',
            '**HTTP**: requests and responses, methods such as GET and POST, status codes, headers and cookies.',
            '**Logins and sessions**: how a site remembers who you are, and what a session cookie or token is.',
            '**APIs**: how modern apps send JSON between the page and the server, and how they check who is asking.',
            '**HTML and JavaScript**: enough to read a page\'s code and follow what a button really does.',
            '**The Linux command line**: moving around, reading files and running tools.',
            '**One scripting language**: Python or JavaScript, to automate small, boring tasks.',
          ],
        },
        {
          type: 'p',
          text: 'You do not need a degree for any of this. Your browser\'s developer tools are the best free teacher: open them on any site and watch the requests go out and the responses come back.',
        },
      ],
    },
    {
      id: 'step-2-vulnerabilities',
      title: 'Step 2: Learn the common web vulnerabilities',
      blocks: [
        {
          type: 'p',
          text: 'The **OWASP Top 10** is the standard list of the most critical security risks to web applications. The 2025 edition, published in November 2025, is the current one. Learn what each risk means and why it happens:',
        },
        {
          type: 'table',
          head: ['OWASP Top 10:2025 risk', 'In simple words'],
          rows: [
            ['**A01** Broken Access Control', 'Users can see or change things that are not theirs.'],
            ['**A02** Security Misconfiguration', 'Unsafe settings: debug pages, default accounts, open storage.'],
            ['**A03** Software Supply Chain Failures', 'Risky or outdated libraries, packages and build tools.'],
            ['**A04** Cryptographic Failures', 'Sensitive data that is not protected well enough.'],
            ['**A05** Injection', 'User input treated as code or as part of a command.'],
            ['**A06** Insecure Design', 'A flaw in how a feature was planned, not just coded.'],
            ['**A07** Authentication Failures', 'Weak login, password reset or session handling.'],
            ['**A08** Software or Data Integrity Failures', 'Code or data trusted without checking where it came from.'],
            ['**A09** Security Logging & Alerting Failures', 'Attacks that go unnoticed because nothing is logged or alerted.'],
            ['**A10** Mishandling of Exceptional Conditions', 'Errors and unusual cases that leave the app in an unsafe state.'],
          ],
        },
        {
          type: 'p',
          text: 'For a first bug, beginners do best with types that need understanding more than tools: **broken access control** (for example, opening another user\'s order by changing a number), **information disclosure**, **business logic flaws** and **cross-site scripting (XSS)**. Our [web exploitation guide](/ctf-categories/web-exploitation) explains the main ideas in CTF form.',
        },
      ],
    },
    {
      id: 'step-3-practise',
      title: 'Step 3: Practise legally before you hunt',
      blocks: [
        {
          type: 'p',
          text: 'Practise each bug type on targets that are built to be attacked, until you can find it on purpose and explain its cause, impact and fix. These are good places to start:',
        },
        {
          type: 'table',
          head: ['Where', 'Cost', 'What you get'],
          rows: [
            ['[PortSwigger Web Security Academy](https://portswigger.net/web-security)', 'Free', 'Written lessons and interactive labs on topics such as SQL injection, XSS, access control, SSRF and API testing.'],
            ['[Hacker101](https://www.hackerone.com/hacker101) by HackerOne', 'Free', 'Video lessons and a CTF. Reach 26 points in its CTF and you become eligible for invitations to private bug bounty programs.'],
            ['[OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)', 'Free, open source', 'A deliberately insecure web shop you run on your own computer, with challenges covering the whole OWASP Top Ten.'],
            ['CTF competitions ([how to start](/how-to-start-ctf))', 'Usually free', 'Timed challenges with a scoreboard. The web category is the closest to bug bounty.'],
            ['[CyberHx Pentest Lab](/certifications)', 'CAPT USD 149 (1 year), CPPT USD 199', 'Guided modules and hands-on lab machines, with a certification exam at the end.'],
          ],
        },
        {
          type: 'p',
          text: 'A good rule: do not move to real programs until you have solved labs for at least the first five risks in the OWASP list without reading the solution.',
        },
      ],
    },
    {
      id: 'step-4-rules',
      title: 'Step 4: Learn the rules: scope, safe harbour and the law',
      blocks: [
        {
          type: 'p',
          text: 'Every program has a policy. Read it twice before you test anything. These are the parts that matter most:',
        },
        {
          type: 'list',
          items: [
            '**Scope**: the exact domains, apps and bug types you may test. Anything not listed is out of scope.',
            '**Rules of engagement**: what is never allowed, usually denial-of-service, social engineering, physical attacks and testing on other users. Many programs also limit automated scanning.',
            '**Safe harbour**: the program\'s promise not to take legal action if you follow its policy in good faith.',
            '**Disclosure**: when, and if, you may talk about the bug in public. Never publish before the program agrees.',
          ],
        },
        {
          type: 'p',
          text: '**The law.** In the USA, the UK, the EU and India, getting into a computer system without the owner\'s permission is against the law. A program\'s policy is that permission; outside it, you have none. The table shows the main law in four regions, and where to report a bug when there is no program:',
        },
        {
          type: 'table',
          head: ['Where', 'Main law', 'Good to know', 'Report a bug with no program to'],
          rows: [
            ['**USA**', 'Computer Fraud and Abuse Act (CFAA)', 'Since May 2022, US Justice Department policy says good-faith security research should not be charged under the CFAA. It is not a free pass, and state laws still apply.', '[CISA](https://www.cisa.gov/resources-tools/programs/coordinated-vulnerability-disclosure-program), the national coordinated vulnerability disclosure program'],
            ['**United Kingdom**', 'Computer Misuse Act 1990', 'Unauthorised access to computer material is an offence under section 1.', '[NCSC](https://www.ncsc.gov.uk/information/vulnerability-reporting) Vulnerability Reporting Service, for UK government services'],
            ['**European Union**', 'National laws based on Directive 2013/40/EU', 'The directive makes illegal access to information systems a crime in EU countries. Under NIS2, each country names a national CSIRT to coordinate disclosure, and you can report anonymously if you ask.', 'Your country\'s national CSIRT. [ENISA](https://www.enisa.europa.eu/topics/vulnerability-disclosure) runs the EU Vulnerability Database.'],
            ['**India**', 'Information Technology Act, 2000 (sections 43 and 66)', 'Access without permission is penalised; done dishonestly or fraudulently, it can mean up to three years in prison, a fine of up to ₹5 lakh, or both.', '[CERT-In](https://www.cert-in.org.in/RVDCP.jsp), or [NCIIPC](https://nciipc.gov.in/trending/RVDP.html) for critical infrastructure'],
          ],
        },
        {
          type: 'p',
          text: 'National teams coordinate reports; they do not give you permission to test. CERT-In, for example, says that reporting to it does not exempt you from the law. Laws differ by country and change over time, and the law of the place where the system is can apply too. This is general information, not legal advice.',
        },
        {
          type: 'note',
          text: 'Found something on a site that has no program? Stop testing, do not access any data, and report it through the site\'s security contact (often listed in its security.txt file) or to your national team from the table above.',
        },
      ],
    },
    {
      id: 'step-5-platforms',
      title: 'Step 5: Choose a bug bounty platform and your first program',
      blocks: [
        {
          type: 'p',
          text: 'Most programs are run on bug bounty platforms. A platform hosts the programs, receives your reports, helps the company check them and pays you. The big platforms are global: hunters in the USA, Europe, India and everywhere else use the same ones, and you can join several:',
        },
        {
          type: 'table',
          head: ['Platform', 'What you will find there'],
          rows: [
            ['[HackerOne](https://www.hackerone.com/)', 'Public bug bounty programs and VDPs, free Hacker101 training, and private invitations as you build a track record.'],
            ['[Bugcrowd](https://www.bugcrowd.com/)', 'Public programs, VDPs and private invitations.'],
            ['[Intigriti](https://www.intigriti.com/)', 'Public and private programs, with guides for beginners on its blog.'],
            ['[YesWeHack](https://www.yeswehack.com/)', 'Public and private programs and VDPs.'],
            ['Company programs', 'Some companies run their own program on their website. Look for a security, bug bounty or responsible disclosure page.'],
          ],
        },
        {
          type: 'p',
          text: 'For your first program, a **VDP** is often the better start. It does not pay money, but VDPs tend to accept beginners more readily, have simpler scopes and let you build a track record. When you move to paid programs, prefer wide scope and an active program. Then stay on **one target for weeks**, not one day: you find more when you know an application well.',
        },
        {
          type: 'p',
          text: 'Want a friendly first target? CyberHx runs its own [responsible disclosure program](/responsible-disclosure) for cyberhx.com, ctf.cyberhx.com and pentestlab.cyberhx.com. It does not pay money, but every valid report gets a place in our [Hall of Fame](/hall-of-fame) and a researcher certificate.',
        },
      ],
    },
    {
      id: 'step-6-method',
      title: 'Step 6: Hunt with a method, not luck',
      blocks: [
        {
          type: 'p',
          text: 'Hunters who find bugs again and again follow a method. A simple one for beginners:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Read the policy** and write down the scope and the rules in your notes.',
            '**Use the application like a normal user.** Make two of your own test accounts and try every feature, role and setting.',
            '**Map it**: list the pages, the API calls behind them, and which data belongs to which user.',
            '**Pick one bug class and test it everywhere.** For example: can account A see or change anything that belongs to account B?',
            '**Prove impact with the least harm.** Use only your own accounts and data. Never read, keep or change other people\'s data.',
            '**Stop when you find something**, save your proof and write the report.',
            '**Keep notes** of what you tested, so you do not repeat work and can come back later.',
          ],
        },
        {
          type: 'p',
          text: 'Tools help you see and repeat requests, but they do not replace thinking, and many programs limit automated scanning. Manual testing finds the bugs that scanners miss. Our [pentest tools guide](/pentest-tools) explains what the main tool types are for.',
        },
      ],
    },
    {
      id: 'step-7-report',
      title: 'Step 7: Write a bug report that gets accepted',
      blocks: [
        {
          type: 'p',
          text: 'The report is what gets you paid. Write it so that someone who has never seen the app can repeat your steps in a few minutes:',
        },
        {
          type: 'list',
          items: [
            '**Title**: the bug type, where it is and what it allows. For example: "Broken access control on invoice page lets any user read other users\' invoices".',
            '**Summary**: two or three sentences in plain words.',
            '**Steps to reproduce**: numbered, starting from a fresh account.',
            '**Proof**: screenshots or a short screen recording.',
            '**Impact**: what a real attacker could do with it, honestly, without exaggerating.',
            '**Severity**: many programs use the CVSS scoring system, or their own scale.',
            '**Suggested fix**: one or two lines, if you know it.',
          ],
        },
        {
          type: 'p',
          text: 'National teams ask for the same core pieces. CERT-In\'s form, for example, asks for the affected product and version, a description with steps to reproduce, supporting evidence and the impact. A report written this way works almost anywhere.',
        },
        {
          type: 'p',
          text: 'Not every report is paid. It can be closed as a **duplicate** (someone reported it first), **informative** or **not applicable**. That is normal. Stay polite and patient, and never demand payment or threaten to publish: platforms treat that as extortion and misconduct.',
        },
      ],
    },
    {
      id: 'six-month-plan',
      title: 'A realistic 6-month bug bounty plan',
      blocks: [
        {
          type: 'p',
          text: 'This is a suggested plan for someone studying part time, not a promise. Some people go faster and many take longer. What matters is steady weekly practice.',
        },
        {
          type: 'table',
          head: ['Month', 'Focus', 'You are ready to move on when'],
          rows: [
            ['1', 'Web basics, HTTP, developer tools, Linux, a little Python', 'You can explain what happens when you log in to a website.'],
            ['2', 'OWASP Top 10:2025 and the first labs', 'You have solved beginner labs for access control, XSS and injection.'],
            ['3', 'More labs, Juice Shop, Hacker101 CTF, one CTF event', 'You can find each common bug type without the solution.'],
            ['4', 'Read program policies and public disclosed reports', 'You can explain scope, rules and why each report was valid.'],
            ['5', 'One VDP or wide-scope program, the same target every week', 'You have a full map and notes for one application.'],
            ['6', 'Keep hunting, write and improve reports', 'You have sent reports, and learned from every reply.'],
          ],
        },
      ],
    },
    {
      id: 'earnings',
      title: 'How much do bug bounty hunters earn?',
      blocks: [
        {
          type: 'p',
          text: 'There is no fixed bug bounty salary. You are paid per valid bug, so income goes up and down, and most beginners earn very little in their first months.',
        },
        {
          type: 'p',
          text: 'For scale: according to HackerOne\'s 9th Hacker-Powered Security Report (July 2024 to June 2025), programs on HackerOne paid **USD 81 million** in bounties, 13% more than the year before, and the **average bounty was USD 1,090**. These are platform-wide figures, not what a beginner should expect.',
        },
        {
          type: 'p',
          text: 'Platforms pay out through the payment methods they support for your country. Bounty income is usually taxable: ask a tax adviser where you live (in India, a chartered accountant) how to declare it. The skills you build also lead to steady jobs, such as penetration tester or application security engineer, where a [certification](/certifications) can help you show what you know.',
        },
      ],
    },
    {
      id: 'ai-and-bug-bounty',
      title: 'AI and bug bounty in 2027',
      blocks: [
        {
          type: 'p',
          text: 'AI has changed bug bounty in two ways. Hunters use it: in HackerOne\'s 2025 survey, **70% of researchers** said they use AI tools in their work. And AI systems are now targets: HackerOne saw a **210% rise** in valid AI vulnerability reports, with prompt injection reports up 540%.',
        },
        {
          type: 'list',
          items: [
            'Use AI to learn faster, explain code and write clearer reports.',
            'Check each program\'s rules on automated and AI-assisted testing before you use them.',
            'Never paste a program\'s private details or other people\'s data into a public AI tool.',
            'Check every finding yourself. Programs reject reports that only repeat what a tool guessed.',
          ],
        },
      ],
    },
    {
      id: 'mistakes',
      title: 'Common beginner mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Testing out of scope**, or before reading the policy.',
            '**Reporting scanner output** with no proof of real impact.',
            '**Reporting issues many programs exclude**, such as missing optional security headers or self-XSS.',
            '**Jumping between programs** every day instead of learning one application deeply.',
            '**Giving up after duplicates.** Every duplicate means you found a real bug, just a little late.',
            '**Touching real users\' data** to "prove" impact. Use your own test accounts only.',
            '**Talking about a bug in public** before the program agrees.',
          ],
        },
      ],
    },
  ],
  inEvent:
    'Practise the skills on this roadmap with CyberHx: guided labs and certifications on the Pentest Lab, a free CTF, and our own disclosure program for your first real report.',
  faq: [
    {
      q: 'What is bug bounty in cyber security?',
      a: 'A bug bounty is a reward an organisation pays for finding and reporting a security bug in its systems, under rules it publishes. You are paid for each valid, new bug inside the program\'s scope.',
    },
    {
      q: 'How do I start bug bounty as a complete beginner?',
      a: 'Learn how the web works, then the OWASP Top 10, and practise on free labs such as PortSwigger Web Security Academy, Hacker101 and OWASP Juice Shop. When you can find common bugs on purpose, read a program policy carefully and start with a VDP or a wide-scope program.',
    },
    {
      q: 'Is bug bounty legal?',
      a: 'Yes, when you stay inside a program\'s published scope and rules, because the program gives you permission. Without permission, getting into someone else\'s system is against the law in most countries, for example under the CFAA in the USA and the Computer Misuse Act in the UK. This is general information, not legal advice.',
    },
    {
      q: 'Is bug bounty legal in the USA and Europe?',
      a: 'Yes, inside a program\'s rules. In the USA, Justice Department policy since May 2022 says good-faith security research should not be charged under the CFAA, though state laws still apply. In the EU, NIS2 makes each country name a national team to coordinate vulnerability reports, which you can send anonymously if you ask.',
    },
    {
      q: 'Is bug bounty legal in India?',
      a: 'Yes, when you stay inside a program\'s published scope and rules, because the program gives you permission. Testing a system without the owner\'s permission can be an offence under Sections 43 and 66 of the IT Act, 2000. This is general information, not legal advice.',
    },
    {
      q: 'How long does it take to find your first bug?',
      a: 'There is no fixed timeline. Expect to spend months learning and practising before your first valid report. Weekly practice on one target helps more than quick visits to many.',
    },
    {
      q: 'Which bug bounty platform is best for beginners?',
      a: 'HackerOne, Bugcrowd, Intigriti and YesWeHack all have public programs. HackerOne\'s free Hacker101 is a good start, because 26 points in its CTF make you eligible for private program invitations. Many beginners start with a VDP, which pays no money but is easier to get into.',
    },
    {
      q: 'Are there bug bounty platforms in India?',
      a: 'Hunters in India use the same global platforms as everyone else, such as HackerOne, Bugcrowd, Intigriti and YesWeHack. For bugs in Indian products or government systems, CERT-In accepts vulnerability reports, and NCIIPC runs a disclosure program for critical information infrastructure.',
    },
    {
      q: 'What is the bug bounty salary in India, the USA or Europe?',
      a: 'There is no fixed salary anywhere: you are paid per valid bug, so income varies and most beginners earn little at first. For scale, HackerOne reports an average bounty of USD 1,090 across its programs from July 2024 to June 2025.',
    },
    {
      q: 'Do I need coding for bug bounty?',
      a: 'You need to read code more than write it. Enough HTML and JavaScript to follow what a page does, and a little Python to automate small tasks, is a good start.',
    },
    {
      q: 'What is the difference between bug bounty and penetration testing?',
      a: 'In bug bounty, anyone can join a public program and is paid only for valid new bugs. In a penetration test, a company hires testers under a contract to test set systems for a set time, and pays for the whole job.',
    },
    {
      q: 'What is a VDP?',
      a: 'A vulnerability disclosure program (VDP) is an organisation\'s published way to receive bug reports. Unlike a bug bounty program, it usually does not pay money, but it gives you permission to test within its rules.',
    },
    {
      q: 'Do CTFs help with bug bounty?',
      a: 'Yes. Web CTF challenges teach the same bug types on targets built to be attacked, legally and with a time limit. They are a good bridge between labs and real programs.',
    },
    {
      q: 'Do I need a certification for bug bounty?',
      a: 'No. Programs pay for valid bugs, not certificates. A hands-on certification can still help you learn in a structured way and show your skills when you apply for security jobs.',
    },
  ],
  sources: [
    { title: 'HackerOne: Bug bounty vs. VDP', url: 'https://www.hackerone.com/blog/bug-bounty-vs-vdp-which-program-right-you' },
    { title: 'HackerOne: 9th Hacker-Powered Security Report press release (Oct 2025)', url: 'https://www.hackerone.com/press-release/hackerone-report-finds-210-spike-ai-vulnerability-reports-amid-rise-ai-autonomy' },
    { title: 'Expert Insights: HackerOne report figures, including the average bounty', url: 'https://expertinsights.com/news/hackerone-540-rise-in-prompt-injection' },
    { title: 'Cyber Security News: report period (1 July 2024 to 30 June 2025)', url: 'https://cybersecuritynews.com/hackerone-bug-bounty-paid/' },
    { title: 'OWASP Top 10:2025 introduction', url: 'https://top10.owasp.org/2025/0x00_2025-Introduction/' },
    { title: 'The Register: OWASP Top 10 2025 published (Nov 2025)', url: 'https://www.theregister.com/2025/11/11/new_owasp_top_ten_broken/' },
    { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
    { title: 'HackerOne: Hacker101', url: 'https://hackerone.com/hacker101' },
    { title: 'HackerOne docs: Hacker101 CTF and private invitations', url: 'https://docs.hackerone.com/hackers/hacker101.html' },
    { title: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/' },
    { title: 'OWASP Developer Guide: Juice Shop covers the whole OWASP Top Ten', url: 'https://devguide.owasp.org/07-training-education/01-vulnerable-apps/01-juice-shop' },
    { title: 'Lawfare: US Justice Department revises its CFAA charging policy (May 2022)', url: 'https://www.lawfaremedia.org/article/department-justice-revises-policy-charging-cases-under-computer-fraud-and-abuse-act' },
    { title: 'Greenberg Traurig: the DOJ policy does not affect state law', url: 'https://www.gtlaw.com/he/insights/2022/5/doj-limits-application-of-computer-fraud-and-abuse-act' },
    { title: 'CISA: Coordinated Vulnerability Disclosure Program', url: 'https://www.cisa.gov/resources-tools/programs/coordinated-vulnerability-disclosure-program' },
    { title: 'UK Computer Misuse Act 1990, section 1 (legislation.gov.uk)', url: 'https://www.legislation.gov.uk/ukpga/1990/18/section/1' },
    { title: 'UK NCSC: Vulnerability reporting', url: 'https://ncsc.gov.uk/information/vulnerability-reporting' },
    { title: 'EUR-Lex: Directive 2013/40/EU on attacks against information systems', url: 'https://eur-lex.europa.eu/eli/dir/2013/40' },
    { title: 'NIS2 Article 12: coordinated vulnerability disclosure', url: 'https://advisera.com/nis2/coordinated-vulnerability-disclosure-and-a-european-vulnerability-database/' },
    { title: 'ENISA: Vulnerability disclosure and the EU Vulnerability Database', url: 'https://www.enisa.europa.eu/topics/vulnerability-disclosure' },
    { title: 'CERT-In: Responsible Vulnerability Disclosure and Coordination Policy', url: 'https://www.cert-in.org.in/RVDCP.jsp' },
    { title: 'NCIIPC: Responsible Vulnerability Disclosure Program', url: 'https://nciipc.gov.in/trending/RVDP.html' },
    { title: 'Information Technology Act, 2000: Section 43 (Income Tax Department)', url: 'https://incometaxindia.gov.in/Acts/Information%20Technology%20Act,%202000/102120000000005390.htm' },
    { title: 'Global Compliance News: Sections 43 and 66 of the IT Act', url: 'https://www.globalcompliancenews.com/?p=8668' },
    { title: 'Intigriti: Crafting your bug bounty methodology', url: 'https://www.intigriti.com/researchers/blog/hacking-tools/crafting-your-bug-bounty-methodology-a-complete-guide-for-beginners' },
    { title: 'Intigriti: 7 tips for bug bounty beginners (manual testing)', url: 'https://www.intigriti.com/researchers/blog/hacking-tools/7-tips-for-bug-bounty-beginners.pdf' },
    { title: 'HackerOne docs: misconduct (extortion, spam, harassment)', url: 'https://docs.hackerone.com/en/collections/6084098-getting-started' },
    { title: 'TryHackMe: Bug bounty hunting for beginners', url: 'https://tryhackme.com/resources/blog/bug-bounty-hunting-for-beginners-your-first-practical-guide' },
    { title: 'CyberHx: Responsible disclosure policy', url: 'https://cyberhx.com/responsible-disclosure' },
  ],
};

export default page;
