/* The shape of one "Learn" page (src/content/learn/<slug>.ts), rendered by src/pages/LearnPage.tsx.
   Text fields may use two bits of inline markup only:
     [label](/path)  or  [label](https://…)   a link
     **words**                                bold
   Nothing else (no HTML, no code, no backticks). */

export type LearnBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; head: string[]; rows: string[][] }
  /** A short highlighted note, e.g. "Only test systems you own or have written permission to test." */
  | { type: 'note'; text: string };

export type LearnSection = {
  /** kebab-case anchor, unique on the page */
  id: string;
  /** the H2 */
  title: string;
  blocks: LearnBlock[];
};

export type LearnGuide = {
  /** e.g. '/pentest-tools' */
  path: string;
  /** <title>, at most 60 characters, main keyword first */
  metaTitle: string;
  /** meta description, 120 to 155 characters */
  description: string;
  keywords: string[];
  /** the H1 */
  h1: string;
  /** 1 or 2 sentences: the direct answer to the main search */
  lead: string;
  /** YYYY-MM-DD */
  updated: string;
  /** up to 4 short facts shown under the lead: [label, value] */
  facts?: [string, string][];
  sections: LearnSection[];
  faq: { q: string; a: string }[];
  cta: { title: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } };
  /** pages from external sites that numbers or claims on this page came from */
  sources?: { title: string; url: string }[];
  /** for step-by-step guides: also output HowTo structured data */
  howToSteps?: { name: string; text: string }[];
};
