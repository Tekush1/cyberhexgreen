import type { CategoryPageData } from './categories/types';

/* /partnership: CyberHx's CTF sponsorship and partnership program, laid out like /bug-bounty-roadmap
   (src/pages/PartnershipPage.tsx). Terms as set by the founder on 14 Dec 2026: CTFs under 1,000 participants;
   Pentest Lab vouchers of USD 100 / 80 / 50 for the top three teams; a winning team must have solved at least 75% of
   the web exploitation challenges; the organizer publishes one dedicated post and one dedicated story on LinkedIn,
   Instagram and X tagging CyberHx; promotion only for CTFs that CyberHx organises.
   Keywords: "ctf sponsorship", "ctf sponsors", "how to get sponsors for ctf", "sponsor my ctf", "ctf prize sponsors",
   "free ctf sponsorship", "cybersecurity sponsorship for college events", "ctf partnership". */

export const PARTNERSHIP_EMAIL = 'partnership@cyberhx.com';
export const SPONSORSHIP_EMAIL = 'sponsorship@cyberhx.com';
export const SOCIAL = {
  instagram: { handle: '@cyberhx__', url: 'https://www.instagram.com/cyberhx__' },
  x: { handle: '@cyberhxofficial', url: 'https://x.com/cyberhxofficial' },
  linkedin: { handle: 'CyberHx', url: 'https://www.linkedin.com/company/cyberhx' },
};

const page: CategoryPageData = {
  slug: 'partnership',
  metaTitle: 'CTF Sponsorship & Partnership: Free Prizes | CyberHx',
  description:
    'CyberHx sponsors CTFs with under 1,000 participants: USD 100, 80 and 50 Pentest Lab vouchers for the top three teams. Who can apply, terms and how to apply.',
  keywords: [
    'ctf sponsorship',
    'ctf sponsors',
    'ctf sponsor',
    'how to get sponsors for ctf',
    'sponsor my ctf',
    'ctf prize sponsors',
    'ctf prizes',
    'free ctf sponsorship',
    'ctf partnership',
    'cybersecurity sponsorship for college events',
    'cybersecurity event sponsorship',
    'hackathon sponsorship cybersecurity',
    'cyberhx partnership',
    'cyberhx sponsorship',
    'pentest lab voucher',
  ],
  h1: 'CTF sponsorship and partnership with CyberHx',
  lead:
    'Running a CTF with fewer than 1,000 participants? CyberHx gives its top three teams CyberHx Pentest Lab vouchers worth USD 100, USD 80 and USD 50. There is no fee. In return, you publish one post and one story announcing CyberHx as your partner.',
  updated: '2026-12-14',
  facts: [
    ['Who can apply', 'CTFs with under 1,000 participants'],
    ['Prizes', 'USD 100, 80 and 50 vouchers'],
    ['Winner rule', '75% of web challenges solved'],
    ['Contact', PARTNERSHIP_EMAIL],
  ],
  sections: [
    {
      id: 'what-we-give',
      title: 'What CyberHx gives your CTF',
      blocks: [
        { type: 'p', text: 'For a CTF with fewer than 1,000 registered participants, CyberHx gives one voucher for the [CyberHx Pentest Lab](https://pentestlab.cyberhx.com) to each of the top three teams:' },
        {
          type: 'table',
          head: ['Place', 'Voucher', 'What it is for'],
          rows: [
            ['1st place team', '**USD 100** Pentest Lab voucher', 'Pentest Lab certifications such as [CAPT](/capt) and [CPPT](/cppt), or the MITRE ATT&CK Lab'],
            ['2nd place team', '**USD 80** Pentest Lab voucher', 'The same'],
            ['3rd place team', '**USD 50** Pentest Lab voucher', 'The same'],
          ],
        },
        { type: 'note', text: 'The sponsorship is free for organizers. Each voucher is for the winning team as a whole (one voucher per team), sent to the team captain.' },
      ],
    },
    {
      id: 'who-can-apply',
      title: 'Who can apply',
      blocks: [
        {
          type: 'list',
          items: [
            'Any CTF, anywhere in the world, online or onsite: college, club, community and company events.',
            'Fewer than **1,000 registered participants**.',
            'At least one **web exploitation** challenge, because the winner rule below is based on them.',
            'Write to us before your CTF starts, so your post can announce the prizes.',
          ],
        },
      ],
    },
    {
      id: 'winner-requirements',
      title: 'Winner requirements',
      blocks: [
        { type: 'p', text: 'A team in the top three gets its voucher only if it has solved **at least 75% of the web exploitation challenges** in your CTF. For example, if your CTF has 8 web exploitation challenges, a winning team needs at least 6 of them solved.' },
        { type: 'p', text: 'If a team in the top three has not met this, the voucher for that place is not given. The Pentest Lab is built around web application penetration testing, so the vouchers go to teams that have shown those skills.' },
      ],
    },
    {
      id: 'what-we-ask',
      title: 'What we ask from organizers',
      blocks: [
        { type: 'p', text: 'One **dedicated post** and one **dedicated story** announcing CyberHx as a partner of your CTF, on LinkedIn, Instagram and X (Twitter), tagging CyberHx:' },
        {
          type: 'table',
          head: ['Platform', 'Tag'],
          rows: [
            ['Instagram', `[${SOCIAL.instagram.handle}](${SOCIAL.instagram.url})`],
            ['X (Twitter)', `[${SOCIAL.x.handle}](${SOCIAL.x.url})`],
            ['LinkedIn', `[${SOCIAL.linkedin.handle}](${SOCIAL.linkedin.url})`],
          ],
        },
        { type: 'p', text: 'After the event, send us the final scoreboard and the web exploitation solves of the top three teams, so we can check the winner rule.' },
      ],
    },
    {
      id: 'promotional-support',
      title: 'Promotional support',
      blocks: [
        { type: 'p', text: 'Vouchers and promotion are separate. CyberHx promotes a CTF to its own community **only when CyberHx organises the CTF**, for example through [Host your CTF](/host-your-ctf). We put our name behind the events we run, so we promote only events whose quality we are responsible for.' },
        { type: 'p', text: 'A CTF that only receives vouchers gets the prizes, not promotion from CyberHx.' },
      ],
    },
    {
      id: 'how-to-apply',
      title: 'How to apply',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            `Email [${PARTNERSHIP_EMAIL}](mailto:${PARTNERSHIP_EMAIL}) with your CTF's name, dates, website or CTFtime link, the organizing team, the number of registered (or expected) participants and the number of web exploitation challenges.`,
            'We reply to confirm the partnership in writing.',
            'Publish the dedicated post and story, tagging CyberHx on Instagram, X and LinkedIn.',
            'After the event, send the final scoreboard and the top three teams\' web exploitation solves.',
            'We check the winner rule and send each voucher to the team captain.',
          ],
        },
        { type: 'note', text: `For other sponsorship questions, write to [${SPONSORSHIP_EMAIL}](mailto:${SPONSORSHIP_EMAIL}).` },
      ],
    },
    {
      id: 'terms',
      title: 'Terms and conditions',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'The program is open to CTFs with fewer than 1,000 registered participants. CyberHx may ask for registration numbers.',
            'Prizes are one CyberHx Pentest Lab voucher per team: USD 100 for the 1st place team, USD 80 for the 2nd place team and USD 50 for the 3rd place team.',
            'A team receives its voucher only if it has solved at least 75% of the CTF\'s web exploitation challenges. If it has not, the voucher for that place is not given.',
            `The organizer publishes one dedicated post and one dedicated story on LinkedIn, Instagram and X, tagging ${SOCIAL.instagram.handle} on Instagram, ${SOCIAL.x.handle} on X and CyberHx on LinkedIn (linkedin.com/company/cyberhx).`,
            'The organizer sends the final scoreboard and the top three teams\' web exploitation solves after the event. CyberHx may check the results.',
            'Vouchers can be used only on the CyberHx Pentest Lab (pentestlab.cyberhx.com). They have no cash value and cannot be exchanged for money or resold. Each voucher\'s expiry date is stated when it is issued.',
            'CyberHx gives promotional support only to CTFs that CyberHx organises.',
            'CyberHx may decline an application, or withhold a voucher, where these terms are not met, where cheating is found, or where an event breaks the law.',
            'The organizer is responsible for running the CTF, its rules and its participants\' data. Unless CyberHx organises the CTF, CyberHx is a prize partner only.',
            'CyberHx may change or end this program at any time. A partnership already confirmed in writing keeps the terms it was confirmed with.',
          ],
        },
      ],
    },
  ],
  inEvent: 'Send us your CTF\'s details and we will confirm the partnership in writing.',
  faq: [
    { q: 'Does CyberHx sponsor CTFs?', a: 'Yes. CyberHx sponsors CTFs with fewer than 1,000 registered participants by giving the top three teams CyberHx Pentest Lab vouchers worth USD 100, USD 80 and USD 50.' },
    { q: 'How do I get CyberHx to sponsor my CTF?', a: `Email ${PARTNERSHIP_EMAIL} before your CTF starts with its name, dates, link, organizers, number of participants and number of web exploitation challenges. We confirm the partnership in writing.` },
    { q: 'Is there a fee for the sponsorship?', a: 'No. In return, the organizer publishes one dedicated post and one dedicated story on LinkedIn, Instagram and X, tagging CyberHx.' },
    { q: 'Is the voucher per team or per member?', a: 'Per team. Each of the top three teams gets one voucher, sent to its captain.' },
    { q: 'What do the winning teams need to qualify?', a: 'A team in the top three must have solved at least 75% of the CTF\'s web exploitation challenges. If it has not, the voucher for that place is not given.' },
    { q: 'Can a CTF with 1,000 or more participants apply?', a: `Not for this voucher program. For other sponsorship, write to ${SPONSORSHIP_EMAIL}.` },
    { q: 'Can an international or online CTF apply?', a: 'Yes. CTFs anywhere in the world can apply, online or onsite, as long as they have fewer than 1,000 registered participants.' },
    { q: 'Will CyberHx promote our CTF?', a: 'Only if CyberHx organises the CTF, for example through Host your CTF. A CTF that only receives vouchers gets the prizes, not promotion.' },
    { q: 'Which CyberHx accounts should we tag?', a: `${SOCIAL.instagram.handle} on Instagram, ${SOCIAL.x.handle} on X (Twitter) and CyberHx on LinkedIn (linkedin.com/company/cyberhx).` },
    { q: 'What can the vouchers be used for?', a: 'Anything on the CyberHx Pentest Lab (pentestlab.cyberhx.com), such as the CAPT and CPPT certifications or the MITRE ATT&CK Lab. They have no cash value.' },
  ],
  sources: [
    { title: 'CyberHx Pentest Lab', url: 'https://pentestlab.cyberhx.com' },
    { title: 'CyberHx on Instagram (@cyberhx__)', url: SOCIAL.instagram.url },
    { title: 'CyberHx on X (@cyberhxofficial)', url: SOCIAL.x.url },
    { title: 'CyberHx on LinkedIn', url: SOCIAL.linkedin.url },
  ],
};

export default page;
