import { Gift } from 'lucide-react';
import page from '../content/holidayHacking';
import { CTF_CATEGORIES } from '../data/ctfCategories';
import { ArticleView } from '../components/categories/ArticleView';
import { HolidayArt } from '../components/categories/HolidayArt';

/* /holiday-hacking-challenges: the free December cyber challenges (Advent of Cyber, SANS Holiday Hack Challenge).
   Text in src/content/holidayHacking.ts (update each December); layout shared with /what-is-a-ctf. */

export default function HolidayHackingPage() {
  return (
    <ArticleView
      p={page}
      path="/holiday-hacking-challenges"
      crumbs={[{ label: 'Home', to: '/', ld: 'CyberHx' }, { label: 'CTF guides', to: '/guides' }, { label: 'Holiday hacking challenges' }]}
      eyebrow={{ Icon: Gift, text: 'December 2026 · Free challenges' }}
      art={<HolidayArt />}
      about="Capture the flag (cybersecurity)"
      event={{ eyebrow: 'Free CTF · Beyond the Earth 2027', title: 'After December, play Beyond the Earth 2027', toc: 'What to play in February' }}
      more={{ title: 'The nine categories in Beyond the Earth', cats: CTF_CATEGORIES }}
    />
  );
}
