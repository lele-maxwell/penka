import { expectedLessons, progressStatus } from '@/domain/progress';
import { pct, rateTone, summarize } from '@/domain/rates';
import { schoolWeek } from '@/domain/school-year';
import { parseCounts } from '@/domain/sequence-form';

test('success rate = ≥ 10 ÷ évalués, by boys, girls and total', () => {
  const s = summarize([
    { evaluatedBoys: 20, evaluatedGirls: 30, passedBoys: 10, passedGirls: 12, average: null },
    { evaluatedBoys: 10, evaluatedGirls: 10, passedBoys: 5, passedGirls: 8, average: 11 },
  ]);
  expect([s.rateBoys, s.rateGirls, s.rate]).toEqual([50, 50, 50]);
  expect(pct(1, 0)).toBe(0);
  expect([rateTone(50), rateTone(30), rateTone(29)]).toEqual(['green', 'amber', 'red']);
});

test('expected lessons follow each term over 12 weeks', () => {
  const lessons = [
    ...Array(12).fill({ term: 1 }),
    ...Array(12).fill({ term: 2 }),
    ...Array(6).fill({ term: 3 }),
  ];
  expect(expectedLessons(lessons, 6)).toBe(6);
  expect(expectedLessons(lessons, 12)).toBe(12);
  expect(expectedLessons(lessons, 18)).toBe(18);
  expect(expectedLessons(lessons, 36)).toBe(30);
});

test('progress status from the gap', () => {
  expect(progressStatus(12, 10).label).toBe('En avance');
  expect(progressStatus(9, 10).label).toBe('À jour');
  expect(progressStatus(7, 10).label).toBe('Léger retard');
  expect(progressStatus(5, 10).label).toBe('En retard');
});

test('school week is counted from the first day', () => {
  expect(schoolWeek('2026-09-07', new Date('2026-09-07'))).toBe(1);
  expect(schoolWeek('2026-09-07', new Date('2026-12-01'))).toBe(13);
  expect(schoolWeek('2026-09-07', new Date('2027-08-01'))).toBe(36);
});

test('séquence form: ≥ 10 cannot exceed évalués, évalués cannot exceed class size', () => {
  const size = { boys: 20, girls: 25 };
  const bad = parseCounts(
    { evaluatedBoys: '21', evaluatedGirls: '20', passedBoys: '3', passedGirls: '22', average: '' },
    size,
  );
  expect(bad.ok).toBe(false);
  if (!bad.ok) {
    expect(bad.errors.evaluatedBoys).toBe('Garçons évalués : au plus 20 (effectif).');
    expect(bad.errors.passedGirls).toBe('Filles : « ≥ 10 » ne peut pas dépasser « évalués ».');
  }
  const good = parseCounts(
    { evaluatedBoys: '20', evaluatedGirls: '24', passedBoys: '9', passedGirls: '12', average: '10,5' },
    size,
  );
  expect(good).toEqual({
    ok: true,
    counts: { evaluatedBoys: 20, evaluatedGirls: 24, passedBoys: 9, passedGirls: 12, average: 10.5 },
  });
});
