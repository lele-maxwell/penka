// School calendar: 36 teaching weeks in three terms of 12 weeks, six séquences (two per term).
export const WEEKS_PER_TERM = 12;
export const YEAR_WEEKS = 36;
export const SEQUENCES = [1, 2, 3, 4, 5, 6] as const;

/** School week number (1 to 36) for a date, from the first day of the year. */
export function schoolWeek(yearStart: string, now = new Date()) {
  const days = Math.floor((now.getTime() - new Date(yearStart).getTime()) / 86400000);
  return Math.max(1, Math.min(YEAR_WEEKS, Math.floor(days / 7) + 1));
}

export const termOfWeek = (week: number) => Math.min(3, Math.ceil(week / WEEKS_PER_TERM)) as 1 | 2 | 3;
export const termOfSequence = (sequence: number) => Math.ceil(sequence / 2) as 1 | 2 | 3;

export const sequenceLabel = (n: number) => `Séquence ${n}`;
