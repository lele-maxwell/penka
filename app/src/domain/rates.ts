// Success rates from class counts. "Taux de réussite" = students with ≥ 10 ÷ students evaluated.
import type { SequenceCounts } from '@/api/types';

export const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);

export type RateSummary = {
  evaluatedBoys: number;
  evaluatedGirls: number;
  passedBoys: number;
  passedGirls: number;
  evaluated: number;
  passed: number;
  rateBoys: number;
  rateGirls: number;
  rate: number;
  classes: number;
};

/** Adds up the counts of several classes (or one) and gives the rates. */
export function summarize(rows: SequenceCounts[]): RateSummary {
  const s = rows.reduce(
    (a, r) => ({
      evaluatedBoys: a.evaluatedBoys + r.evaluatedBoys,
      evaluatedGirls: a.evaluatedGirls + r.evaluatedGirls,
      passedBoys: a.passedBoys + r.passedBoys,
      passedGirls: a.passedGirls + r.passedGirls,
    }),
    { evaluatedBoys: 0, evaluatedGirls: 0, passedBoys: 0, passedGirls: 0 },
  );
  const evaluated = s.evaluatedBoys + s.evaluatedGirls;
  const passed = s.passedBoys + s.passedGirls;
  return {
    ...s,
    evaluated,
    passed,
    rateBoys: pct(s.passedBoys, s.evaluatedBoys),
    rateGirls: pct(s.passedGirls, s.evaluatedGirls),
    rate: pct(passed, evaluated),
    classes: rows.length,
  };
}

export type RateTone = 'green' | 'amber' | 'red';

/** 50 % and more: good. 30 to 49 %: to watch. Under 30 %: needs help. */
export const rateTone = (rate: number): RateTone => (rate >= 50 ? 'green' : rate >= 30 ? 'amber' : 'red');
