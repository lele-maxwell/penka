// Rules for entering class counts for a séquence (the server checks them again).
import { z } from 'zod';

import type { SequenceCounts } from '@/api/types';

export type CountsInput = {
  evaluatedBoys: string;
  evaluatedGirls: string;
  passedBoys: string;
  passedGirls: string;
  average: string;
};

const whole = (label: string) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, `${label} : un nombre entier.`)
    .transform((v) => Number(v));

export function countsSchema(classSize: { boys: number; girls: number }) {
  return z
    .object({
      evaluatedBoys: whole('Garçons évalués').refine((n) => n <= classSize.boys, {
        message: `Garçons évalués : au plus ${classSize.boys} (effectif).`,
      }),
      evaluatedGirls: whole('Filles évaluées').refine((n) => n <= classSize.girls, {
        message: `Filles évaluées : au plus ${classSize.girls} (effectif).`,
      }),
      passedBoys: whole('Garçons ≥ 10'),
      passedGirls: whole('Filles ≥ 10'),
      average: z
        .string()
        .trim()
        .transform((v) => v.replace(',', '.'))
        .refine((v) => v === '' || (/^\d+(\.\d+)?$/.test(v) && Number(v) <= 20), {
          message: 'Moyenne entre 0 et 20.',
        })
        .transform((v) => (v === '' ? null : Number(v))),
    })
    .refine((c) => c.passedBoys <= c.evaluatedBoys, {
      path: ['passedBoys'],
      message: 'Garçons : « ≥ 10 » ne peut pas dépasser « évalués ».',
    })
    .refine((c) => c.passedGirls <= c.evaluatedGirls, {
      path: ['passedGirls'],
      message: 'Filles : « ≥ 10 » ne peut pas dépasser « évalués ».',
    });
}

/** Checks the typed values. Returns the counts, or one error message per field. */
export function parseCounts(
  input: CountsInput,
  classSize: { boys: number; girls: number },
): { ok: true; counts: SequenceCounts } | { ok: false; errors: Partial<Record<keyof CountsInput, string>> } {
  const r = countsSchema(classSize).safeParse(input);
  if (r.success) return { ok: true, counts: r.data };
  const errors: Partial<Record<keyof CountsInput, string>> = {};
  for (const i of r.error.issues) {
    const k = i.path[0] as keyof CountsInput;
    if (!errors[k]) errors[k] = i.message;
  }
  return { ok: false, errors };
}

export const toInput = (c?: SequenceCounts): CountsInput => ({
  evaluatedBoys: c ? String(c.evaluatedBoys) : '',
  evaluatedGirls: c ? String(c.evaluatedGirls) : '',
  passedBoys: c ? String(c.passedBoys) : '',
  passedGirls: c ? String(c.passedGirls) : '',
  average: c?.average != null ? String(c.average).replace('.', ',') : '',
});
