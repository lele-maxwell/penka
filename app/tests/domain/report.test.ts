import { buildReport, type ReportClass } from '@/domain/report';

const cls = (name: string, passed: number, done: number, statusKey = 'onTrack'): ReportClass => ({
  name,
  level: '6e',
  teacher: 'TCHOUA Brigitte',
  counts: { evaluatedBoys: 10, evaluatedGirls: 10, passedBoys: passed, passedGirls: passed, average: null },
  progress: { done, expected: 10, total: 40, statusKey, statusLabel: '' },
});

const input = { schoolName: 'Lycée de test', subjectName: 'SVTEEHB', schoolYear: '2026-2027', sequence: 2 };

test('the report names the best and weakest class and proposes remediation', () => {
  const sections = buildReport({ ...input, classes: [cls('6e 1', 8, 10), cls('6e 2', 2, 5, 'late')] });
  const text = Object.fromEntries(sections.map((s) => [s.key, s.text]));
  expect(text.results).toContain('taux de réussite de 50 %');
  expect(text.results).toContain('La meilleure classe est la 6e 1 (80 %), la plus faible la 6e 2 (20 %)');
  expect(text.difficulties).toContain('Taux de réussite inférieur à 30 % en 6e 2.');
  expect(text.resolutions).toContain('Organiser des séances de remédiation en 6e 2');
  expect(text.resolutions).toContain('Prévoir un rattrapage en 6e 2');
});

test('the report never mentions "IA"', () => {
  const all = buildReport({ ...input, classes: [cls('6e 1', 5, 10)] })
    .map((s) => s.text)
    .join(' ');
  expect(all).not.toMatch(/\bIA\b|l’IA/);
});
