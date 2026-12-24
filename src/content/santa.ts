/* cyberhx.com/santa, Christmas 2026: the wishes people can send, and the words that go on their card. */

export const SANTA_PATH = '/santa';
export const SITE_LINK = 'cyberhx.com/santa';
export const INSTA = '@cyberhx__';
export const CAPTION = `I sent my wish to Santa at CyberHx. Send yours: ${SITE_LINK} ${INSTA}`;

export const MAX_WHY = 120;
export const MAX_EXTRA = 40;
export const MAX_NAME = 28;

export type Wish = {
  id: string;
  /** Reads after "This year I wish for". */
  title: string;
  /** The question asked under the wish, if it has one. */
  field?: { label: string; placeholder: string; amount?: boolean; required?: string };
  why: { label: string; placeholder: string; required?: string };
  /** The wish as a sentence on the card. `x` is the answer to `field` ('' when left empty). */
  lead: (x: string) => string;
  /** When the person's own words are the whole wish: a small label above it on the gift card... */
  label?: string;
  /** ...and how the letter introduces it. */
  intro?: string;
};

export const WISHES: Wish[] = [
  {
    id: 'job', title: 'my dream job',
    field: { label: 'Which company?', placeholder: 'Company name' },
    why: { label: 'Because', placeholder: 'e.g. I want to join a red team.' },
    lead: (x) => `I wish for a job at ${x || 'my dream company'}.`,
  },
  {
    id: 'hiring', title: 'my team’s next hire',
    field: { label: 'Who do you want to hire?', placeholder: 'e.g. a SOC analyst in Pune', required: 'Tell Santa who you want to hire.' },
    why: { label: 'Because', placeholder: 'e.g. We are building our first blue team.' },
    lead: (x) => `I wish to hire ${x}.`,
  },
  {
    id: 'goal', title: 'my goal to come true',
    why: { label: 'My goal is', placeholder: 'e.g. Pass my CAPT and find my first CVE.', required: 'Write your goal.' },
    lead: () => '', label: 'My goal for 2027', intro: 'My goal for 2027:',
  },
  {
    id: 'voucher', title: 'a Pentest Lab voucher',
    field: { label: 'How much?', placeholder: '', amount: true, required: 'Write the amount.' },
    why: { label: 'Because', placeholder: 'e.g. I want to finish my CAPT this January.' },
    lead: (x) => `I wish for a Pentest Lab voucher of ${x}.`,
  },
  {
    id: 'hack', title: 'a big hack, the legal kind',
    field: { label: 'What do you want to hack?', placeholder: 'e.g. a bank, in its bug bounty' },
    why: { label: 'Because', placeholder: 'e.g. I want my name in a Hall of Fame.' },
    lead: (x) => (x ? `I wish to hack ${x}. Legally, of course.` : 'I wish for a big hack, the legal kind.'),
  },
  {
    id: 'nullorigin', title: 'a company at Null Origin',
    field: { label: 'Which company?', placeholder: 'Company name', required: 'Name the company.' },
    why: { label: 'Because', placeholder: 'e.g. I want to meet their security team.' },
    lead: (x) => `I wish to see ${x} at Null Origin 2027.`,
  },
  {
    id: 'esport', title: 'cybersecurity esports',
    why: { label: 'Because', placeholder: 'e.g. CTF finals deserve a big stage.' },
    lead: () => 'I wish to see cybersecurity become an esport.',
  },
  {
    id: 'other', title: 'something else',
    why: { label: 'My wish is', placeholder: 'Write any wish you like.', required: 'Write your wish.' },
    lead: () => '', label: 'My wish to Santa',
  },
];

export type SantaCard = { name: string; label: string; intro: string; lead: string; why: string };

/** One line, single spaces. A non-breaking space stays: it keeps "Rs 5,000" together. */
export const oneLine = (s: string) => s.replace(/[ \t\r\n]+/g, ' ').trim();
const sentence = (s: string) => {
  const t = oneLine(s);
  if (!t) return '';
  const c = t.charAt(0).toUpperCase() + t.slice(1);
  return /[.!?…।]$/.test(c) ? c : `${c}.`;
};

export const cardFor = (w: Wish, extra: string, why: string, name: string): SantaCard => ({
  name: oneLine(name).slice(0, MAX_NAME),
  label: w.label ?? '',
  intro: w.intro ?? '',
  lead: w.lead(oneLine(extra).replace(/[.,;]+$/, '').slice(0, MAX_EXTRA)),
  why: sentence(why.slice(0, MAX_WHY)),
});

export type Currency = 'INR' | 'USD';
/** "5000" -> "Rs 5,000" (the letter's handwriting has no rupee sign). */
export const amountText = (raw: string, cur: Currency) => {
  const n = Number(raw.replace(/\D/g, '').slice(0, 6));
  if (!n) return '';
  return cur === 'INR' ? `Rs\u00a0${n.toLocaleString('en-IN')}` : `$${n.toLocaleString('en-US')}`;
};
