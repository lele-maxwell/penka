// Where a class should be in its fiche de progression, and how it compares.
import type { NationalLesson } from '@/api/types';

import { pct } from './rates';
import { WEEKS_PER_TERM } from './school-year';

/** Lessons that should be done by the end of `week`: each term's lessons spread evenly over its 12 weeks. */
export function expectedLessons(lessons: Pick<NationalLesson, 'term'>[], week: number) {
  let expected = 0;
  for (const term of [1, 2, 3] as const) {
    const inTerm = lessons.filter((l) => l.term === term).length;
    const weeksIn = Math.max(0, Math.min(WEEKS_PER_TERM, week - (term - 1) * WEEKS_PER_TERM));
    expected += Math.round((inTerm * weeksIn) / WEEKS_PER_TERM);
  }
  return Math.min(lessons.length, expected);
}

export type ProgressKey = 'ahead' | 'onTrack' | 'slightlyLate' | 'late';

export type ProgressStatus = {
  key: ProgressKey;
  label: string;
  tone: 'navy' | 'green' | 'amber' | 'red';
  gap: number;
};

const STATUS: Record<ProgressKey, Omit<ProgressStatus, 'gap'>> = {
  ahead: { key: 'ahead', label: 'En avance', tone: 'navy' },
  onTrack: { key: 'onTrack', label: 'À jour', tone: 'green' },
  slightlyLate: { key: 'slightlyLate', label: 'Léger retard', tone: 'amber' },
  late: { key: 'late', label: 'En retard', tone: 'red' },
};

/** gap = lessons done − lessons expected. One lesson either way still counts as on track. */
export function progressStatus(done: number, expected: number): ProgressStatus {
  const gap = done - expected;
  const key: ProgressKey = gap >= 2 ? 'ahead' : gap >= -1 ? 'onTrack' : gap >= -3 ? 'slightlyLate' : 'late';
  return { ...STATUS[key], gap };
}

export type ClassProgress = {
  done: number;
  total: number;
  expected: number;
  donePct: number;
  expectedPct: number;
  status: ProgressStatus;
};

export function classProgress(
  lessons: Pick<NationalLesson, 'term'>[],
  doneCount: number,
  week: number,
): ClassProgress {
  const expected = expectedLessons(lessons, week);
  return {
    done: doneCount,
    total: lessons.length,
    expected,
    donePct: pct(doneCount, lessons.length),
    expectedPct: pct(expected, lessons.length),
    status: progressStatus(doneCount, expected),
  };
}
