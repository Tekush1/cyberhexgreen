/* Every organiser guide on the site, in reading order. Used by the guides hub and the "More guides" list on each guide.
   Adding one: add it here, in src/pages/CtfGuides.tsx (content), src/App.tsx (route), scripts/prerender.mjs and api/sitemap.ts. */
export const CTF_GUIDES: { path: string; label: string; blurb: string }[] = [
  { path: '/what-is-a-ctf', label: 'What is CTF?', blurb: 'CTF meaning and full form: how a CTF competition works, the types, categories, examples and how to start.' },
  { path: '/how-to-organize-a-ctf', label: 'How to organize a CTF', blurb: 'The full step-by-step guide, from the first decision to the certificates.' },
  { path: '/ctf-checklist', label: 'CTF organiser checklist', blurb: 'Every task before, during and after the event, in order.' },
  { path: '/ctf-formats', label: 'CTF formats compared', blurb: 'Jeopardy, Attack-Defense, King of the Hill and Boot2Root: which one fits your event.' },
  { path: '/ctf-challenge-categories', label: 'CTF challenge categories', blurb: 'Web, crypto, forensics, OSINT, reverse, pwn and more: what each one tests.' },
  { path: '/ai-proof-ctf-challenges', label: 'CTF challenges AI cannot solve', blurb: 'Why AI breaks ordinary CTFs and how challenges are built to resist it.' },
  { path: '/ctf-anti-cheat', label: 'Stop cheating in a CTF', blurb: 'Flag sharing, multiple accounts and AI: how to catch and prevent each one.' },
  { path: '/ctf-rules-template', label: 'CTF rules template', blurb: 'A complete set of rules you can copy and adapt.' },
  { path: '/ctf-sponsorship', label: 'How to get CTF sponsors', blurb: 'Who to ask, what to ask for, and an email you can send.' },
  { path: '/college-ctf', label: 'Organize a CTF in your college', blurb: 'Approvals, budget, team and timeline for a campus or fest CTF.' },
  { path: '/corporate-ctf', label: 'CTF for companies', blurb: 'Team training, security awareness and hiring CTFs for organisations.' },
  { path: '/low-cost-ctf', label: 'Low-cost CTF', blurb: 'What a CTF costs, example budgets and where to save.' },
];
