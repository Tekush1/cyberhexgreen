import { Bug, Code2, Crosshair, Fingerprint, Globe, Lock, Orbit, Satellite, SatelliteDish, type LucideIcon } from 'lucide-react';
import { CTF_CATEGORY_LIST, type CtfCategoryInfo } from './ctfCategoryList';

/* The Beyond the Earth challenge categories with their icons (the list itself is in ./ctfCategoryList). */

export type CtfCategory = CtfCategoryInfo & { Icon: LucideIcon };

const ICONS: Record<string, LucideIcon> = {
  'satcom-rf-sdr': SatelliteDish, 'orbital-mechanics': Orbit, pwn: Bug, 'web-exploitation': Globe, 'reverse-engineering': Code2,
  cryptography: Lock, forensics: Fingerprint, osint: Crosshair, gnss: Satellite,
};

export const CTF_CATEGORIES: CtfCategory[] = CTF_CATEGORY_LIST.map((c) => ({ ...c, Icon: ICONS[c.slug] ?? Satellite }));
export const categoryByName = (name: string) => CTF_CATEGORIES.find((c) => c.name === name);
export const categoryBySlug = (slug: string) => CTF_CATEGORIES.find((c) => c.slug === slug);
export { CATEGORY_BASE, CATEGORY_PATHS, categoryPath } from './ctfCategoryList';
