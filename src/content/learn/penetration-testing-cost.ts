import type { LearnGuide } from './types';

const guide: LearnGuide = {
  path: '/penetration-testing-cost',
  metaTitle: 'Penetration Testing Cost: Pricing Models, Rates and Tools',
  description:
    'What decides penetration testing cost: typical prices by test type, pricing models, hourly rates in India, tool costs and the cost of learning it yourself.',
  keywords: [
    'penetration testing cost',
    'pentest pricing',
    'penetration testing pricing',
    'penetration testing price',
    'pen testing cost',
    'penetration testing cost per hour',
    'penetration testing cost in India',
    'pentest pricing model',
    'penetration testing platform pricing',
    'penetration testing software cost',
  ],
  h1: 'Penetration testing cost: prices, pricing models and tools',
  lead:
    'Penetration testing cost depends mostly on what you test, how big it is and how long testing takes. Invicti’s 2025 pricing guide gives a typical range of a few thousand to over USD 150,000 per test.',
  updated: '2026-12-11',
  facts: [
    ['Typical test (Invicti 2025)', 'A few thousand to USD 150,000+'],
    ['One web app (Invicti 2025)', 'USD 4,000 to 20,000+'],
    ['Security hourly rate (Clutch 2026)', 'USD 100 to 149; India USD 25 to 49'],
    ['Learn it yourself (CyberHx)', 'CAPT USD 149, CPPT USD 199'],
  ],
  sections: [
    {
      id: 'what-decides-the-cost',
      title: 'What decides penetration testing cost',
      blocks: [
        {
          type: 'p',
          text: 'A penetration test, or pentest, is an attack on your systems that you ask for and allow. The tester tries to break in, then reports what they found and how to fix it.',
        },
        {
          type: 'p',
          text: 'Most of the penetration testing cost is the tester’s time, so anything that adds days adds cost. The main factors are:',
        },
        {
          type: 'list',
          items: [
            '**Scope and size:** what is tested. More pages, user roles, servers or API endpoints (addresses that apps call to swap data) mean more days.',
            '**Type of test:** web app, network, mobile app, cloud and API tests need different skills.',
            '**Black, grey or white box:** how much inside information the tester gets (see the table).',
            '**Testing days:** many quotes are days multiplied by a day rate. A test of a few days costs far less than one of several weeks.',
            '**Retesting:** a second check that your fixes work. Invicti’s guide notes that many firms charge extra for it.',
            '**The report:** clear findings, proof and fix steps take time to write.',
            '**Tester skill:** senior testers charge more per day, but often find more, faster.',
            '**Compliance:** if a standard such as PCI DSS (for card payments) requires the test, its rules can add work.',
          ],
        },
        {
          type: 'table',
          head: ['Approach', 'What the tester gets'],
          rows: [
            ['Black box', 'No inside information, like an outside attacker'],
            ['Grey box', 'Some information, such as a normal user login'],
            ['White box', 'Full information, such as source code and design documents'],
          ],
        },
        {
          type: 'p',
          text: 'Invicti’s guide says black box is usually cheaper but shows you less. Grey and white box need more setup, but usually give better results.',
        },
      ],
    },
    {
      id: 'pricing-by-test-type',
      title: 'Penetration testing pricing by type of test',
      blocks: [
        {
          type: 'p',
          text: 'These typical ranges come from one source: Invicti’s 2025 pricing guide. Invicti makes web security testing software. Prices are in US dollars per test.',
        },
        {
          type: 'table',
          head: ['Type of test', 'What it checks', 'Typical range (Invicti, 2025)'],
          rows: [
            ['Web app', 'A website or web application', 'USD 4,000 to 20,000+'],
            ['API', 'How apps and servers swap data', 'USD 4,000 to 20,000'],
            ['Mobile app', 'An Android or iOS app', 'USD 5,000 to 25,000 per platform'],
            ['External network', 'Systems anyone can reach from the internet', 'USD 2,000 to 15,000'],
            ['Internal network', 'Your company network, as if an attacker got inside', 'USD 5,000 to 30,000'],
            ['Cloud', 'Your setup on AWS, Azure or Google Cloud', 'USD 8,000 to 25,000+'],
            ['Red team', 'A longer exercise that copies a real attack on the whole company', 'USD 30,000 to 150,000+'],
          ],
        },
        {
          type: 'p',
          text: 'The guide says scope and complexity drive these prices. For APIs, it names the number of endpoints, the login method and how complex the business rules are.',
        },
        {
          type: 'p',
          text: 'Be careful with very cheap offers. Some are only automated scans for known weaknesses, with no person trying to break in.',
        },
      ],
    },
    {
      id: 'pentest-pricing-models',
      title: 'Pentest pricing models: fixed price, day rate or subscription',
      blocks: [
        {
          type: 'p',
          text: 'Testers usually charge in one of three ways. Ask which one a quote uses, so you compare like with like.',
        },
        {
          type: 'table',
          head: ['Pricing model', 'How you pay', 'Good when', 'Watch out for'],
          rows: [
            ['Fixed project price', 'One agreed price for an agreed scope', 'Your scope is clear and stable', 'Work outside the scope costs extra'],
            ['Day or hourly rate', 'A rate times the days or hours worked', 'The work is hard to size in advance', 'The bill grows if the work takes longer'],
            ['Subscription (pentest as a service)', 'A monthly or yearly fee', 'You release new code often', 'How much testing by people is included'],
          ],
        },
        {
          type: 'p',
          text: 'Pentest as a service, or PTaaS, sells testing as an ongoing service. Findings often appear on a web dashboard as testers find them.',
        },
      ],
    },
    {
      id: 'cost-per-hour-and-india',
      title: 'Penetration testing cost per hour and in India',
      blocks: [
        {
          type: 'p',
          text: 'Clutch is a website where companies review IT service providers. Its 2026 cybersecurity pricing guide gives these hourly rates:',
        },
        {
          type: 'list',
          items: [
            'Average for providers on Clutch: **USD 100 to 149 an hour**.',
            'Providers in the United States: USD 150 to 199 an hour.',
            'Providers in India: **USD 25 to 49 an hour**.',
          ],
        },
        {
          type: 'p',
          text: 'These rates cover all cybersecurity work, not only pentests. A lower rate does not always mean a lower total, because a skilled tester may finish faster.',
        },
        {
          type: 'p',
          text: 'Penetration testing cost in India depends on the same factors as anywhere else. Pentests there are often sold as VAPT and quoted in rupees. VAPT means vulnerability assessment (a scan for known weaknesses) plus penetration testing.',
        },
        {
          type: 'p',
          text: 'Some government and regulated projects in India ask for a CERT-In empanelled auditor. That is a firm approved by CERT-In, the Indian Computer Emergency Response Team. If you need one, ask early.',
        },
      ],
    },
    {
      id: 'software-and-platform-pricing',
      title: 'Penetration testing software cost and platform pricing',
      blocks: [
        {
          type: 'p',
          text: 'Pentest tools are the programs testers use to map, scan and test systems. Several widely used ones are free and open source. Open source means anyone can use the program and read its code.',
        },
        {
          type: 'table',
          head: ['Tool', 'What it is for', 'Cost'],
          rows: [
            ['Nmap', 'Finding devices and open services on a network', 'Free and open source'],
            ['ZAP', 'Testing web applications', 'Free and open source'],
            ['Metasploit Framework', 'Checking if known weaknesses can really be used, in a controlled test', 'Open source'],
            ['Burp Suite Community Edition', 'Hands-on web app testing', 'Free'],
            ['Burp Suite Professional', 'Web app testing with more features, including a scanner', 'USD 499 per user per year'],
            ['Nessus Professional', 'Automated scanning for known weaknesses', 'USD 4,790 for a one-year licence'],
          ],
        },
        {
          type: 'p',
          text: 'Paid prices come from the makers’ websites and Capterra, checked in December 2026. They can change. Our [Pentest tools](/pentest-tools) guide explains what each tool does.',
        },
        {
          type: 'p',
          text: '**Penetration testing platform pricing** depends on the kind of platform:',
        },
        {
          type: 'list',
          items: [
            '**Pentest as a service platforms:** human testing with results on a dashboard, usually for a monthly or yearly fee.',
            '**Automated testing software:** usually a yearly licence, often priced by the number of users or targets.',
            '**Training platforms**, such as the CyberHx Pentest Lab: you pay to learn, not to get your systems tested.',
          ],
        },
        {
          type: 'note',
          text: 'Only use security tools and techniques on systems you own or have written permission to test. You may also use them inside CTF (Capture The Flag) and lab environments built for practice. Using them anywhere else can be a crime.',
        },
      ],
    },
    {
      id: 'cost-of-learning',
      title: 'The cost of learning penetration testing yourself',
      blocks: [
        {
          type: 'p',
          text: 'You can start learning with very little money:',
        },
        {
          type: 'list',
          items: [
            '**Free tools**, like the ones above.',
            '**Practice machines:** systems built to be weak on purpose, for safe practice. The [Practice targets](https://pentestlab.cyberhx.com/practice) list links to well-known ones that you run yourself.',
            '**CTF competitions:** you solve security challenges to find hidden text called flags. See [How to start CTF](/how-to-start-ctf).',
            '**Training platforms and certifications:** a clear path, hands-on labs and a certificate. They usually charge per month, per year or per course.',
          ],
        },
        {
          type: 'p',
          text: 'CyberHx offers two pentest certifications on its Pentest Lab:',
        },
        {
          type: 'table',
          head: ['Certification', 'Level', 'Price and access', 'What you do'],
          rows: [
            ['[CAPT](/capt) (Certified Associate Penetration Tester)', 'Beginner', 'USD 149, 1 year of access', '14 study modules with quizzes, 14 daily hands-on lab assessments, then a 6-hour final exam'],
            ['[CPPT](/cppt) (Certified Professional Penetration Tester)', 'Intermediate to advanced', 'USD 199, lifetime access', '60+ hours: advanced web attacks, privilege escalation, Active Directory attacks and professional reporting'],
          ],
        },
        {
          type: 'p',
          text: 'Privilege escalation means turning limited access into admin-level access. Active Directory is the system many companies use to manage Windows users and computers.',
        },
        {
          type: 'p',
          text: 'Certificates are emailed, and anyone can verify them on creds.cyberhx.com. You also earn XP (experience points) from passing module quizzes and climb ranks.',
        },
        {
          type: 'p',
          text: 'CyberHx does not sell penetration testing services and does not test companies’ systems. It trains people and runs CTFs. Companies can use it for team training and hiring CTFs: see [For companies](/companies).',
        },
      ],
    },
    {
      id: 'lower-the-cost',
      title: 'How to lower your pen testing cost',
      blocks: [
        {
          type: 'p',
          text: 'These steps can lower your penetration testing cost without cutting what matters:',
        },
        {
          type: 'list',
          items: [
            '**Set a clear scope.** List the exact apps, APIs, servers and user roles. A vague scope often means a higher quote.',
            '**Fix easy problems first.** Update old software and run free scanners on your own systems. Paid days then go to harder problems.',
            '**Test what matters most.** Start with systems that face the internet or hold customer data.',
            '**Share what you can.** Logins, API documents and network maps save the tester time spent guessing.',
            '**Be ready on day one.** Check that logins and the test setup work, so no paid days are lost.',
            '**Agree the retest price early,** in the quote, before work starts.',
            '**Train your team.** Developers who understand common attacks write safer code, so later tests find fewer problems.',
          ],
        },
      ],
    },
    {
      id: 'good-quote',
      title: 'What a good pentest quote should include',
      blocks: [
        {
          type: 'p',
          text: 'A good quote says exactly what you will get. Check for these points before you sign:',
        },
        {
          type: 'list',
          items: [
            '**Scope:** the exact apps, web addresses, API endpoints, networks or cloud accounts, and what is left out.',
            '**Approach:** black, grey or white box, and the public method used, such as the OWASP Web Security Testing Guide.',
            '**Days and people:** the number of testing days and the testers’ experience.',
            '**Price model:** fixed price or day rate, and what happens if work takes longer.',
            '**Rules of engagement:** your written permission to test, the testing dates, and who to call if something breaks.',
            '**Report:** a short summary for managers, then each finding with a risk rating, proof and fix steps.',
            '**Retest:** whether one is included, and until when.',
            '**Confidentiality:** how your data and the report are stored, shared and deleted.',
          ],
        },
        {
          type: 'p',
          text: 'If a quote cannot say how much hands-on testing you get, it may just be an automated scan.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'How much does a penetration test cost?',
      a: 'Penetration testing cost depends on scope, test type and testing days. Invicti’s 2025 pricing guide gives a typical range of a few thousand to over USD 150,000 per test. For one web app, it gives USD 4,000 to 20,000 or more.',
    },
    {
      q: 'What is the penetration testing cost per hour?',
      a: 'Clutch’s 2026 cybersecurity pricing guide gives an average of USD 100 to 149 an hour. It lists USD 150 to 199 in the United States and USD 25 to 49 in India. These rates cover all cybersecurity work, not only pentests.',
    },
    {
      q: 'What is the penetration testing cost in India?',
      a: 'In India, pentests are often sold as VAPT and quoted in rupees. Clutch’s 2026 guide lists USD 25 to 49 an hour for cybersecurity providers in India. The total depends on scope, test type and testing days.',
    },
    {
      q: 'Why is one penetration testing price much lower than another?',
      a: 'The quotes may not cover the same work. Compare the scope, testing days, approach and retests. A very cheap offer may be only an automated scan.',
    },
    {
      q: 'How much does penetration testing software cost?',
      a: 'Several widely used tools, such as Nmap and ZAP, are free and open source. Burp Suite Professional costs USD 499 per user per year. Tenable lists Nessus Professional at USD 4,790 for one year (prices checked in December 2026).',
    },
    {
      q: 'How does penetration testing platform pricing work?',
      a: 'Pentest as a service platforms usually charge a monthly or yearly fee for testing by people. Automated testing software is usually a yearly licence. Training platforms charge for learning, not for testing your systems.',
    },
    {
      q: 'How much does it cost to learn penetration testing?',
      a: 'You can start with free tools, practice machines and CTFs. On the CyberHx Pentest Lab, CAPT for beginners costs USD 149 for 1 year of access. CPPT, for intermediate to advanced learners, costs USD 199 with lifetime access.',
    },
    {
      q: 'Does CyberHx sell penetration testing services?',
      a: 'No. CyberHx does not test companies’ systems. It trains pentesters on the CyberHx Pentest Lab and runs CTFs. Companies can use CyberHx for team training and hiring CTFs.',
    },
  ],
  cta: {
    title: 'Learn penetration testing yourself',
    text: 'Build hands-on pentest skills on the CyberHx Pentest Lab. CAPT is for beginners (USD 149, 1 year of access). CPPT is for intermediate to advanced learners (USD 199, lifetime access).',
    primary: { label: 'See CAPT and CPPT', href: '/certifications' },
    secondary: { label: 'Training for companies', href: '/companies' },
  },
  sources: [
    {
      title: 'Invicti: How much does penetration testing cost in 2026? (July 2025)',
      url: 'https://www.invicti.com/blog/web-security/penetration-testing-pricing-guide',
    },
    {
      title: 'Clutch: Cybersecurity Pricing Guide 2026 (updated September 2026)',
      url: 'https://clutch.co/it-services/cybersecurity/pricing',
    },
    { title: 'PortSwigger: Burp Suite Professional', url: 'https://portswigger.net/burp/pro' },
    { title: 'PortSwigger: Burp Suite Community Edition', url: 'https://portswigger.net/burp/communitydownload' },
    { title: 'Capterra: Burp Suite Professional pricing 2026', url: 'https://www.capterra.com/p/178476/PortSwigger/pricing/' },
    { title: 'Tenable: Buy Nessus Professional', url: 'https://www.tenable.com/buy' },
    { title: 'ZAP (Zed Attack Proxy)', url: 'https://www.zaproxy.org/' },
    { title: 'Nmap: Network Mapper', url: 'https://nmap.org/' },
    { title: 'Metasploit', url: 'https://www.metasploit.com/' },
    {
      title: 'CERT-In: Guidelines for CERT-In Empanelled Information Security Auditing Organizations (PDF)',
      url: 'https://dgrpg.punjab.gov.in/wp-content/uploads/2023/04/Auditor_Guidelines.pdf',
    },
  ],
};

export default guide;
