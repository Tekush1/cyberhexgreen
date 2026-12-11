import type { CategoryPageData } from './types';
import satcom from './satcom-rf-sdr';
import orbital from './orbital-mechanics';
import pwn from './pwn';
import web from './web-exploitation';
import reverse from './reverse-engineering';
import crypto from './cryptography';
import forensics from './forensics';
import osint from './osint';
import gnss from './gnss';

/** Category pages by slug. Add a page here and set `page: true` for it in src/data/ctfCategoryList.ts. */
export const CATEGORY_PAGES: Record<string, CategoryPageData> = Object.fromEntries(
  [satcom, orbital, pwn, web, reverse, crypto, forensics, osint, gnss].map((p) => [p.slug, p]),
);
