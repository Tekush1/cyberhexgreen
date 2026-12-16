import type { CategoryPageData } from './categories/types';

/* /ctfd-alternatives: CTF platforms compared (hosted and open source), laid out like /bug-bounty-roadmap
   (src/pages/CtfdAlternativesPage.tsx). Picked 16 Dec 2026 from Search Console: "ctf platform" (pos 23), "best ctf
   platforms" (9.8), "ctfd platform" (6.5), "ctf platform open source". Different angle from the blog post
   /blog/best-ctf-hosting-platforms, which it links to. Prices and facts checked on each vendor's own page on
   16 Dec 2026 (see sources); recheck before changing. CyberHx is one of the platforms: the page says so. */

const page: CategoryPageData = {
  slug: 'ctfd-alternatives',
  metaTitle: 'CTFd Alternatives 2027: 8 CTF Platforms Compared (Free & Paid)',
  description:
    'CTFd alternatives for hosting a CTF: hosted platforms and open-source scoreboards compared on price, dynamic flags, containers, scale and who runs the servers.',
  keywords: [
    'ctfd alternatives',
    'ctfd alternative',
    'ctf platform',
    'ctf platforms',
    'best ctf platforms',
    'ctf hosting platform',
    'ctf platform open source',
    'open source ctf platform',
    'ctfd vs rctf',
    'hosted ctfd pricing',
    'ctf scoreboard software',
    'host a ctf',
  ],
  h1: 'CTFd alternatives: CTF platforms compared',
  lead:
    'CTFd is a widely used CTF platform, but it is not the only choice. Here are eight platforms for hosting a Capture the Flag event, hosted and open source, compared on price, dynamic flags, challenge containers, scale and who has to run the servers. CyberHx is one of them; we say where it fits and where it does not.',
  updated: '2026-12-16',
  facts: [
    ['Compared', '4 hosted, 4 open source'],
    ['Hosted pricing', 'Per event or per month'],
    ['Self-hosting', 'Free software, paid servers and time'],
    ['Prices checked', '16 December 2026'],
  ],
  sections: [
    {
      id: 'at-a-glance',
      title: 'CTF platforms at a glance',
      blocks: [
        {
          type: 'table',
          head: ['Platform', 'Type', 'Price (checked 16 Dec 2026)', 'Best for'],
          rows: [
            ['[CTFd (open source)](https://github.com/CTFd/CTFd)', 'Self-hosted', 'Free software; you pay for servers', 'Teams with their own DevOps'],
            ['[Hosted CTFd](https://ctfd.io/pricing/)', 'Hosted, monthly', 'USD 50 to 300 a month billed yearly (60 to 360 monthly); minimum 1 month', 'Long-running CTFs and classes'],
            ['[Hack The Box CTF Marketplace](https://help.hackthebox.com/en/articles/7982769-ctf-marketplace)', 'Hosted, credits', 'CTF credits (1 credit = USD 0.55); e.g. a 1-day event for up to 100 users is 1,000 credits, plus content', 'Company events with ready content'],
            ['[US Cyber Range CloudCTF](https://www.uscyberrange.org/pricing/)', 'Hosted, monthly', 'USD 80 a month up to 100 players, 130 up to 250, 326 up to 1,500; no minimum months', 'Courses and classroom CTFs'],
            ['[CyberHx Host your CTF](/host-your-ctf)', 'Hosted, per event, with challenges', 'USD 89, 148 or 199 per event, challenges included', 'One-day events that also need challenges'],
            ['[rCTF](https://github.com/otter-sec/rctf)', 'Self-hosted', 'Free software', 'Large public CTFs, per-team containers'],
            ['[Root the Box](https://github.com/moloch--/RootTheBox)', 'Self-hosted', 'Free software (Apache 2.0)', 'Game-style training events'],
            ['[kCTF](https://google.github.io/kctf/)', 'Challenge infrastructure', 'Free software; runs on Kubernetes', 'Hosting risky challenges safely, next to a scoreboard'],
          ],
        },
        { type: 'note', text: 'Disclosure: CyberHx makes this page and sells Host your CTF. Prices change; each link goes to the vendor\'s own page.' },
      ],
    },
    {
      id: 'how-to-choose',
      title: 'How to choose a CTF platform',
      blocks: [
        {
          type: 'list',
          items: [
            '**Who runs the servers?** Self-hosting is free software but someone must set up, scale and watch the servers during the event. Hosted platforms take that on for a fee.',
            '**How long is the event?** A one-day CTF fits per-event pricing. Monthly plans suit classes and CTFs that stay open for weeks.',
            '**Do you need dynamic flags?** A unique flag per team makes flag sharing easy to catch. Not every plan includes it, so check before you pay.',
            '**Do challenges need containers?** Web and pwn challenges often need a running service, sometimes one per team. Check whether the platform runs containers for you, lets you bring your own, or not at all.',
            '**How many players?** Plans often limit page views, containers or participants, so check the limit against your expected turnout.',
            '**Do you already have challenges?** Most platforms give you an empty scoreboard. Writing and testing good challenges is usually the biggest job.',
            '**Anti-cheat and data:** look for submission logs, flag-sharing alerts and a way to export results.',
          ],
        },
      ],
    },
    {
      id: 'hosted-platforms',
      title: 'Hosted CTF platforms',
      blocks: [
        { type: 'p', text: '**Hosted CTFd.** The managed version of CTFd. Plans run from USD 50 a month (Basic, billed yearly; USD 60 monthly) with 250k page views and 5 container servers, to USD 300 a month (Professional) with 3 million page views and 30 container servers. Instances are billed for at least one month, and educational institutions and non-profits can ask for a discount.' },
        { type: 'p', text: '**Hack The Box CTF Marketplace.** Organizations build an event on Hack The Box, choose challenges from its CTF library or ready-made packs (10 to 50 challenges), and pay in CTF credits worth USD 0.55 each. Hack The Box\'s own examples: a one-day event for up to 100 users costs 1,000 credits, and 10 challenges cost 4,000 credits. By default the next three calendar days cannot be booked, and teams have at most 15 players.' },
        { type: 'p', text: '**US Cyber Range CloudCTF.** Stand-alone CTF hosting costs USD 80 a month for up to 100 players, USD 130 for up to 250 and USD 326 for up to 1,500, with no minimum number of months, and premium plans include its challenge library. A basic version comes with its course plans, so instructors can run CTFs for their students.' },
        { type: 'p', text: '**CyberHx Host your CTF.** Per-event packages that include the challenges as well as the platform: Beginner (USD 89, 25 easy-to-medium challenges), Pro (USD 148, 40 medium-to-hard challenges including Pwn, Web, Boot2Root and a chained challenge) and Max (USD 199, adds a custom 3D event website and custom challenges), each with 8 hours of hosting. CyberHx ran Pinaka CTF 2026 for NFSU Chennai Campus. It fits one-day events that need challenges written for them; for a CTF that stays open for weeks, a monthly plan fits better.' },
      ],
    },
    {
      id: 'open-source-platforms',
      title: 'Open-source CTF platforms',
      blocks: [
        { type: 'p', text: '**CTFd.** The open-source core is free to self-host and is widely used for CTF scoreboards. You run the servers, database and backups yourself, or move to Hosted CTFd later.' },
        { type: 'p', text: '**rCTF.** Released by the redpwn team in 2020 and now maintained by OtterSec, who released rCTF v2 in July 2026. It has several scoring curves, a scoreboard built for thousands of teams, and per-team challenge instances on Docker or Kubernetes.' },
        { type: 'p', text: '**Root the Box.** A Python scoring engine under the Apache 2.0 license, built for game-style events: penalties, hints, dynamic scoring, team file sharing and a CTFtime-compatible scoreboard feed.' },
        { type: 'p', text: '**kCTF.** Built by Google\'s security team. It is not a scoreboard: it is Kubernetes-based infrastructure that sandboxes challenges with nsjail, so you can safely host vulnerable services. Teams usually pair it with CTFd or rCTF.' },
      ],
    },
    {
      id: 'self-hosting-cost',
      title: 'What self-hosting really costs',
      blocks: [
        { type: 'p', text: 'Open-source platforms are free to download, but an event still needs servers for the scoreboard and for every challenge that runs as a service, plus someone on call during the event. The bigger cost is usually time: setting up, load testing, hardening challenges and fixing problems while players wait.' },
        { type: 'p', text: 'A common path is to self-host for a small club event, then move to a hosted plan once the event grows or the team that knows the servers graduates.' },
      ],
    },
    {
      id: 'next-steps',
      title: 'Next steps',
      blocks: [
        { type: 'p', text: 'Planning your first event? Read [how to organize a CTF](/how-to-organize-a-ctf), use the [CTF rules template](/ctf-rules-template) and the [CTF checklist](/ctf-checklist), and see our longer review of [CTF hosting platforms](/blog/best-ctf-hosting-platforms). CTFs under 1,000 participants can also apply for free prizes through the [CyberHx partnership](/partnership).' },
      ],
    },
  ],
  inEvent: 'Want to see a CTF platform in action? Beyond the Earth runs on the CyberHx platform: a free 12-hour online CTF on 27 February 2027.',
  faq: [
    { q: 'What is the best alternative to CTFd?', a: 'It depends on who runs the servers. For a free self-hosted option, rCTF and Root the Box are the main open-source alternatives. For hosted options, compare Hosted CTFd, Hack The Box CTF Marketplace, US Cyber Range CloudCTF and CyberHx on price per event or per month, dynamic flags and container support.' },
    { q: 'Is CTFd free?', a: 'The open-source CTFd core is free to self-host. Hosted CTFd costs USD 50 to 300 a month billed yearly (USD 60 to 360 billed monthly), with a minimum of one month.' },
    { q: 'What is the cheapest way to host a CTF?', a: 'Self-hosting an open-source platform has no licence cost, but you pay for servers and spend time running them. For a one-day event, per-event pricing usually costs less than a monthly plan.' },
    { q: 'Why do per-team dynamic flags matter?', a: 'When every team gets its own flag, a shared flag points straight to the team it came from, so flag sharing is easy to catch. Check whether the plan you pick includes them.' },
    { q: 'What is kCTF?', a: 'kCTF is Google\'s open-source, Kubernetes-based infrastructure for hosting CTF challenges in nsjail sandboxes. It is not a scoreboard, so it is usually paired with a platform like CTFd or rCTF.' },
    { q: 'Can I host a CTF without writing challenges?', a: 'Yes. Hack The Box CTF Marketplace lets you pick challenges from its library, US Cyber Range CloudCTF includes a challenge library, and CyberHx Host your CTF packages include 25 or 40 challenges.' },
    { q: 'Which platform is best for a college CTF in India?', a: 'Compare a per-event package with challenges included, such as CyberHx Host your CTF, against self-hosting CTFd or rCTF if your club has someone to run the servers and write challenges.' },
  ],
  sources: [
    { title: 'CTFd: Hosted CTFd pricing', url: 'https://ctfd.io/pricing/' },
    { title: 'CTFd on GitHub', url: 'https://github.com/CTFd/CTFd' },
    { title: 'Hack The Box Help Center: CTF Marketplace', url: 'https://help.hackthebox.com/en/articles/7982769-ctf-marketplace' },
        { title: 'US Cyber Range: Pricing', url: 'https://www.uscyberrange.org/pricing/' },
    { title: 'OtterSec: Introducing rCTF v2 (14 July 2026)', url: 'https://osec.io/blog/rctf-v2' },
    { title: 'Root the Box on GitHub', url: 'https://github.com/moloch--/RootTheBox' },
    { title: 'kCTF documentation (Google)', url: 'https://google.github.io/kctf/' },
  ],
};

export default page;
