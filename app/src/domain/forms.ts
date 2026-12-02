// Form rules shared by the sign-up, invitation and "new department" screens.
// The server checks the same rules again (never trust the app alone).
import { z } from 'zod';

export const accountSchema = z.object({
  fullName: z.string().trim().min(3, 'Indiquez votre nom complet.'),
  email: z.string().trim().email('Adresse e-mail invalide.'),
  password: z.string().min(8, 'Le mot de passe doit avoir au moins 8 caractères.'),
});

export const departmentSchema = z.object({
  schoolName: z.string().trim().min(3, 'Indiquez le nom de l’établissement.'),
  town: z.string().trim().min(2, 'Indiquez la ville.'),
  subjectId: z.string().min(1, 'Choisissez la matière.'),
  schoolYear: z.string().regex(/^\d{4}-\d{4}$/, 'Année scolaire au format 2026-2027.'),
});

export const contactSchema = z
  .string()
  .trim()
  .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/\D/g, '').length >= 9, {
    message: 'Indiquez une adresse e-mail ou un numéro de téléphone valide.',
  });

/** Field name → first error message, or {} when everything is fine. */
export function fieldErrors<T>(schema: z.ZodType<T>, value: unknown): Partial<Record<keyof T, string>> {
  const r = schema.safeParse(value);
  if (r.success) return {};
  const out: Partial<Record<keyof T, string>> = {};
  for (const issue of r.error.issues) {
    const k = issue.path[0] as keyof T;
    if (k !== undefined && !out[k]) out[k] = issue.message;
  }
  return out;
}

/** The school year in progress: from September, "2026-2027". */
export function currentSchoolYear(now = new Date()) {
  const y = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
  return `${y}-${y + 1}`;
}
