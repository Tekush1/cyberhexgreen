import type { LearnBlock } from '../learn/types';

/* The text of one CTF category page (/ctf-categories/<slug>), laid out by src/pages/CategoryPage.tsx.
   Same inline markup as the Learn pages: [label](/path or https://…) for a link, **words** for bold, nothing else.
   Rules for this content: simple English; concepts only (no commands, exploit steps or real-world attack guidance);
   no invented numbers or claims; every fact checkable in the sources list. */

/** A drawing made for one page (src/components/categories/Figures.tsx). */
export type CategoryFigure = 'gnss-four-satellites' | 'satcom-link' | 'orbit-types' | 'flag-flow' | 'ctf-board' | 'bounty-roadmap';

export type CategoryBlock = LearnBlock | { type: 'figure'; figure: CategoryFigure; caption: string };

export type CategorySection = {
  /** kebab-case anchor, unique on the page */
  id: string;
  /** the H2 */
  title: string;
  blocks: CategoryBlock[];
};

export type CategoryPageData = {
  /** must match src/data/ctfCategories.ts */
  slug: string;
  /** full <title>, under ~60 characters */
  metaTitle: string;
  /** meta description, about 150 characters */
  description: string;
  keywords: string[];
  h1: string;
  lead: string;
  /** YYYY-MM-DD */
  updated: string;
  /** four quick facts under the hero: [label, value] */
  facts: [string, string][];
  sections: CategorySection[];
  /** one short paragraph: this category in Beyond the Earth 2027 */
  inEvent: string;
  faq: { q: string; a: string }[];
  sources: { title: string; url: string }[];
};
