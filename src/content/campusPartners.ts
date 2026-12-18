import type { CategoryPageData } from './categories/types';
import { PARTNERSHIP_EMAIL, SOCIAL } from './partnership';

/* /campus-partners: Campus Partner program for Null Origin: Beyond the Earth 2027 (src/pages/CampusPartnersPage.tsx).
   Deal as set by the founder on 18 Dec 2026: the college sends its students an official notice, names a faculty or
   club coordinator and publishes one post on its social accounts; in return CyberHx lists its logo as a Campus Partner
   on the Beyond the Earth page, publishes a campus leaderboard with the college's best players, and gives the college's
   top team a Pentest Lab voucher. The voucher's value is stated in the written confirmation (not fixed here).
   Keywords: "university partner ctf", "college partnership cybersecurity event", "campus partner ctf",
   "ctf for colleges", "student cybersecurity competition partner". */

export const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSe8CRkyykiS3PAwtb1wbZKxbqPasUPAXPjuTZkiHFIjM3_AFw/viewform';

export const EVENT = {
  name: 'Null Origin: Beyond the Earth 2027',
  date: '27 February 2027',
  page: '/beyond-the-earth',
  register: 'https://cyberhx.com/beyond-the-earth?registrationform',
};

const page: CategoryPageData = {
  slug: 'campus-partners',
  metaTitle: 'Campus Partner Program: Bring Your College to Beyond the Earth CTF | CyberHx',
  description:
    'Make your university or college a Campus Partner of Null Origin: Beyond the Earth 2027, a free 12-hour online CTF. Logo, campus leaderboard and a Pentest Lab voucher.',
  keywords: [
    'campus partner',
    'university partner ctf',
    'college partnership cybersecurity',
    'ctf for colleges',
    'ctf for universities',
    'college cybersecurity competition',
    'student ctf competition 2027',
    'cybersecurity club partnership',
    'beyond the earth ctf',
    'null origin ctf',
    'cyberhx campus partner',
  ],
  h1: 'Campus Partners: bring your college to Beyond the Earth',
  lead:
    'Null Origin: Beyond the Earth 2027 is a free, 12-hour online CTF qualifier round on 27 February 2027. Teams from around the world run real attacks on a simulated space mission. Make your university or college a Campus Partner: tell your students about it, and we put your college on the event page, publish a campus leaderboard and give your top team a Pentest Lab voucher.',
  updated: '2026-12-18',
  facts: [
    ['Event', 'Beyond the Earth · 27 Feb 2027'],
    ['Cost', 'Free for colleges and players'],
    ['Who can join', 'Any university or college'],
    ['Contact', PARTNERSHIP_EMAIL],
  ],
  sections: [
    {
      id: 'the-deal',
      title: 'The deal',
      blocks: [
        {
          type: 'table',
          head: ['Your college gives', 'Your college gets'],
          rows: [
            ['An **official notice** to your students about the event and its registration link', 'Your **logo on the Beyond the Earth page** as a Campus Partner'],
            ['A **faculty or club coordinator** we can talk to', 'A **campus leaderboard** after the event, showing your college\'s best players'],
            ['**One post** on your college or club social accounts', 'A **Pentest Lab voucher** for your top team'],
          ],
        },
        { type: 'note', text: 'There is no fee, for the college or for players. Beyond the Earth is free to enter.' },
      ],
    },
    {
      id: 'the-event',
      title: 'About Beyond the Earth',
      blocks: [
        {
          type: 'list',
          items: [
            '**Date:** Saturday 27 February 2027, a 12-hour online qualifier round, 04:30 to 16:30 UTC (10:00 AM to 10:00 PM IST).',
            '**Challenges:** nine categories built around a simulated space mission: SATCOM, RF & SDR, orbital mechanics and GNSS, alongside PWN, web exploitation, reverse engineering, cryptography, forensics and OSINT.',
            '**Teams:** 1 to 4 players. Students from your college can form teams together.',
            `**Registration:** free, at [cyberhx.com/beyond-the-earth](${EVENT.page}).`,
          ],
        },
        { type: 'p', text: 'Read the [event page](/beyond-the-earth) for the full rules, prizes and timings.' },
      ],
    },
    {
      id: 'campus-leaderboard',
      title: 'The campus leaderboard',
      blocks: [
        { type: 'p', text: 'Players and teams name their college when they register. After the event, we publish a campus leaderboard for each Campus Partner, using the final scoreboard: your college\'s best players and teams, by score.' },
        { type: 'p', text: 'It shows the team and player names from the scoreboard, never email addresses or phone numbers.' },
      ],
    },
    {
      id: 'voucher',
      title: 'The Pentest Lab voucher',
      blocks: [
        { type: 'p', text: 'Your college\'s **top team** is the highest-placed team on the final scoreboard that registered under your college\'s name. It gets one voucher for the [CyberHx Pentest Lab](https://pentestlab.cyberhx.com), sent to the team captain.' },
        { type: 'p', text: 'The voucher can be used for Pentest Lab certifications such as [CAPT](/capt) and [CPPT](/cppt), or the MITRE ATT&CK Lab. Its value is stated in our written confirmation.' },
      ],
    },
    {
      id: 'how-to-join',
      title: 'How to become a Campus Partner',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            `Fill in the [Campus Partner application form](${FORM_URL}), or email [${PARTNERSHIP_EMAIL}](mailto:${PARTNERSHIP_EMAIL}?subject=Campus%20Partner%3A%20) with your college's name, city and country, the coordinator's name, role and official email, and your logo (PNG or SVG).`,
            'We reply to confirm the partnership in writing, with the voucher\'s value.',
            'Send the official notice to your students and publish one post, tagging CyberHx.',
            'We add your logo to the Beyond the Earth page.',
            'After the event, we publish your campus leaderboard and send the voucher to your top team\'s captain.',
          ],
        },
        { type: 'note', text: 'Please write to us before 20 February 2027, so your students have time to register and form teams.' },
      ],
    },
    {
      id: 'what-to-post',
      title: 'What to post',
      blocks: [
        { type: 'p', text: 'One post on your college or club accounts announcing that your college is a Campus Partner of Beyond the Earth, with the registration link, tagging CyberHx:' },
        {
          type: 'table',
          head: ['Platform', 'Tag'],
          rows: [
            ['Instagram', `[${SOCIAL.instagram.handle}](${SOCIAL.instagram.url})`],
            ['X (Twitter)', `[${SOCIAL.x.handle}](${SOCIAL.x.url})`],
            ['LinkedIn', `[${SOCIAL.linkedin.handle}](${SOCIAL.linkedin.url})`],
          ],
        },
        { type: 'p', text: 'Posting on one platform is enough. We can send you the event poster to use.' },
      ],
    },
    {
      id: 'terms',
      title: 'Terms',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Any university or college can apply, anywhere in the world. A faculty member, department or recognised student club can apply on its behalf.',
            'A partnership starts when CyberHx confirms it in writing.',
            'The college sends its students an official notice about the event, names a coordinator and publishes one post tagging CyberHx.',
            'CyberHx lists the college\'s logo as a Campus Partner on the Beyond the Earth page, publishes a campus leaderboard after the event and gives the college\'s top team one Pentest Lab voucher, sent to the team captain.',
            'The top team is the highest-placed team on the final scoreboard that registered under the college\'s name. Teams found cheating are removed from the scoreboard first.',
            'Vouchers can be used only on the CyberHx Pentest Lab (pentestlab.cyberhx.com). They have no cash value and cannot be exchanged for money or resold. Each voucher\'s value and expiry date are stated when it is issued.',
            'The college gives CyberHx permission to show its name and logo on the Beyond the Earth page for the event. CyberHx removes them on request.',
            'Being a Campus Partner does not change the event\'s rules or prizes for any player.',
            'CyberHx may decline an application or end a partnership if these terms are not met.',
          ],
        },
      ],
    },
  ],
  inEvent: 'Send us your college\'s details and we will confirm the partnership in writing.',
  faq: [
    { q: 'What is the Campus Partner program?', a: 'A free partnership for universities and colleges around Null Origin: Beyond the Earth 2027, a 12-hour online CTF on 27 February 2027. The college tells its students about the event; CyberHx lists the college as a Campus Partner, publishes a campus leaderboard and gives its top team a Pentest Lab voucher.' },
    { q: 'Does it cost anything?', a: 'No. It is free for colleges, and the event is free for players.' },
    { q: 'Who can apply?', a: 'Any university or college, anywhere in the world. A faculty member, department or recognised student club can apply for it.' },
    { q: 'What does the college need to do?', a: 'Send an official notice to students, name a faculty or club coordinator, and publish one post on its social accounts tagging CyberHx.' },
    { q: 'How is the top campus team decided?', a: 'It is the highest-placed team on the final scoreboard that registered under the college\'s name.' },
    { q: 'Do students have to play in teams from the same college?', a: 'No. Teams have 1 to 4 players from anywhere. A team counts for your campus leaderboard when it registers under your college\'s name.' },
    { q: 'How do we apply?', a: `Fill in the Campus Partner application form linked on this page, or email ${PARTNERSHIP_EMAIL} with the college's name, city and country, the coordinator's details and your logo. We confirm in writing.` },
  ],
  sources: [
    { title: 'Null Origin: Beyond the Earth 2027', url: 'https://cyberhx.com/beyond-the-earth' },
    { title: 'CyberHx Pentest Lab', url: 'https://pentestlab.cyberhx.com' },
    { title: 'CyberHx on Instagram (@cyberhx__)', url: SOCIAL.instagram.url },
    { title: 'CyberHx on LinkedIn', url: SOCIAL.linkedin.url },
  ],
};

export default page;
