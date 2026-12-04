// Department sums used by the HOD screens. Rates are always recomputed from the sums, never averaged.
import { isExamLevel, LEVELS } from '@/domain/levels';
import { pct, summarize } from '@/domain/rates';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export const sumOf = (classes: ClassOverview[], seq: number) =>
  summarize(classes.map((c) => c.results[seq]).filter((r) => r !== undefined));

export const enteredIn = (classes: ClassOverview[], seq: number) =>
  classes.filter((c) => c.results[seq]).length;

export function coverageOf(classes: ClassOverview[]) {
  const done = classes.reduce((s, c) => s + c.progress.done, 0);
  const expected = classes.reduce((s, c) => s + c.progress.expected, 0);
  const total = classes.reduce((s, c) => s + c.progress.total, 0);
  return { done, expected, total, rate: Math.min(100, pct(done, expected || 1)), ofFiche: pct(done, total) };
}

export const levelsIn = (classes: ClassOverview[]) =>
  LEVELS.filter((l) => classes.some((c) => c.cls.level === l));

export type Cycle = 'all' | 'inter' | 'exam';
export const inCycle = (c: ClassOverview, cy: Cycle) =>
  cy === 'all' || (cy === 'exam' ? isExamLevel(c.cls.level) : !isExamLevel(c.cls.level));

export const pupils = (classes: ClassOverview[]) => ({
  boys: classes.reduce((s, c) => s + c.cls.boys, 0),
  girls: classes.reduce((s, c) => s + c.cls.girls, 0),
});
