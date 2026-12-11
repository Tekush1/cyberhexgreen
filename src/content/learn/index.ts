import type { LearnGuide } from './types';
import howToStartCtf from './how-to-start-ctf';
import pentestTools from './pentest-tools';
import mitreAttackLab from './mitre-attack-lab';
import captExam from './capt-exam';
import spaceSecurityCtf from './space-security-ctf';
import penetrationTestingCost from './penetration-testing-cost';

/** Every Learn page, by path. */
export const LEARN_PAGES: Record<string, LearnGuide> = Object.fromEntries(
  [howToStartCtf, pentestTools, mitreAttackLab, captExam, spaceSecurityCtf, penetrationTestingCost].map((g) => [g.path, g]),
);
