import { accountSchema, currentSchoolYear, fieldErrors } from '@/domain/forms';

test('account rules give one French message per field', () => {
  expect(fieldErrors(accountSchema, { fullName: 'A', email: 'x', password: '123' })).toEqual({
    fullName: 'Indiquez votre nom complet.',
    email: 'Adresse e-mail invalide.',
    password: 'Le mot de passe doit avoir au moins 8 caractères.',
  });
  expect(
    fieldErrors(accountSchema, { fullName: 'NOM Prénom', email: 'a@b.cm', password: '12345678' }),
  ).toEqual({});
});

test('school year starts in September', () => {
  expect(currentSchoolYear(new Date('2026-12-01'))).toBe('2026-2027');
  expect(currentSchoolYear(new Date('2027-03-01'))).toBe('2026-2027');
  expect(currentSchoolYear(new Date('2027-09-01'))).toBe('2027-2028');
});
