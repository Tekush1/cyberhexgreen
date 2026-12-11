import type { CategoryPageData } from './types';
import gnss from './gnss';

/** Category pages by slug. Add a page here and set `page: true` for it in src/data/ctfCategories.ts. */
export const CATEGORY_PAGES: Record<string, CategoryPageData> = {
  [gnss.slug]: gnss,
};
