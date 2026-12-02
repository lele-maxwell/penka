// Small display helpers shared by the teacher and HOD screens.
import type { SequenceResult } from '@/api';
import { summarize } from '@/domain/rates';

/** "4e Espagnol 1" -> "4e Esp. 1", so chart labels fit. */
export const shortClass = (name: string) => name.replace('Espagnol', 'Esp.').replace('Allemand', 'All.');

/** Rates of one class for one séquence, or null when not entered. */
export const rateOf = (r: SequenceResult | undefined) => (r ? summarize([r]) : null);

/** "Mercredi 2 décembre 2026". */
export function todayLabel(now = new Date()) {
  const s = now.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const signed = (n: number) => `${n >= 0 ? '+' : ''}${n}`;
