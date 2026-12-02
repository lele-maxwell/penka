import type { Level, NationalLesson, Term } from '../../types';

import { SVTEEHB_TERMS, SVTEEHB_TITLES } from './fiches-svteehb';

export const LEVELS: Level[] = ['6e', '5e', '4e', '3e', '2nde', '1ère', 'Tle'];

// 2nd cycle titles are not loaded yet: the demo uses numbered lessons for them.
const SECOND_CYCLE: Partial<Record<Level, number>> = { '2nde': 30, '1ère': 48, Tle: 50 };

function generated(n: number) {
  const modules = ['Module I', 'Module II', 'Module III', 'Module IV', 'Module V'];
  return Array.from(
    { length: n },
    (_, i) => `${modules[Math.floor((i / n) * modules.length)]} – Leçon ${i + 1}`,
  );
}

export function buildLessons(subjectId: string): NationalLesson[] {
  return LEVELS.flatMap((level) => {
    const titles = SVTEEHB_TITLES[level] ?? generated(SECOND_CYCLE[level] ?? 30);
    const n = titles.length;
    const terms = SVTEEHB_TERMS[level] ?? { t1: Math.round(n * 0.37), t2: Math.round(n * 0.75) };
    return titles.map((title, i) => {
      const term: Term = i < terms.t1 ? 1 : i < terms.t2 ? 2 : 3;
      return { id: `${subjectId}-${level}-${i + 1}`, subjectId, level, order: i + 1, title, term };
    });
  });
}
