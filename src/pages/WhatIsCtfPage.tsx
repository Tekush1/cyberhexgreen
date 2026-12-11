import { Flag } from 'lucide-react';
import page from '../content/whatIsCtf';
import { CTF_CATEGORIES } from '../data/ctfCategories';
import { ArticleView } from '../components/categories/ArticleView';
import { FlagArt } from '../components/categories/CtfFigures';

/* /what-is-a-ctf: the beginner's guide to Capture the Flag. Text in src/content/whatIsCtf.ts, layout shared with the
   category pages (src/components/categories/ArticleView.tsx). Listed as a guide in src/data/ctfGuideList.ts. */

export default function WhatIsCtfPage() {
  return (
    <ArticleView
      p={page}
      path="/what-is-a-ctf"
      crumbs={[{ label: 'Home', to: '/', ld: 'CyberHx' }, { label: 'CTF guides', to: '/guides' }, { label: 'What is a CTF?' }]}
      eyebrow={{ Icon: Flag, text: 'CTF basics · Beginner guide' }}
      art={<FlagArt />}
      about="Capture the flag (cybersecurity)"
      event={{ eyebrow: 'Free CTF · Beyond the Earth 2027', title: 'Ready to play? Join Beyond the Earth 2027', toc: 'Play Beyond the Earth 2027' }}
      more={{ title: 'The nine categories in Beyond the Earth', cats: CTF_CATEGORIES }}
    />
  );
}
