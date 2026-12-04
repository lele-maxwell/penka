// Draft of a teacher's own report ("Mon rapport") for one séquence, written from the numbers
// ("Rédigé par le système"). Pure function: same input, same text. The teacher reads and edits it.
// Only data Penka has: lesson progress against the fiche and class counts per séquence.
import { summarize, type RateSummary } from './rates';
import type { ReportClass } from './report';

export type TeacherReportClass = ReportClass & { previous?: ReportClass['counts'] };

export type TeacherReportInput = {
  teacher: string;
  subjectName: string;
  sequence: number;
  classes: TeacherReportClass[];
};

export type TeacherReportSection = { key: string; title: string; text: string };

const lessons = (n: number) => `${n} leçon${n > 1 ? 's' : ''}`;

function classText(c: TeacherReportClass, seq: number) {
  const p = c.progress;
  const progress =
    p.statusKey === 'late' || p.statusKey === 'slightlyLate'
      ? `La progression accuse un retard de ${lessons(p.expected - p.done)} sur la fiche (${p.done} faites sur ${p.expected} prévues à ce jour).`
      : `La progression est conforme à la fiche (${p.done} leçons faites sur ${p.expected} prévues à ce jour).`;
  if (!c.counts) return `Résultats de la séquence ${seq} non encore saisis. ${progress}`;
  const r = summarize([c.counts]);
  const parts = [
    `Sur ${r.evaluated} élèves évalués (${r.evaluatedBoys} garçons, ${r.evaluatedGirls} filles), ${r.passed} ont obtenu 10 ou plus, soit un taux de réussite de ${r.rate} % (garçons ${r.rateBoys} %, filles ${r.rateGirls} %).`,
  ];
  if (c.previous) {
    const d = r.rate - summarize([c.previous]).rate;
    parts.push(
      d > 0
        ? `Ce taux progresse de ${d} points par rapport à la séquence ${seq - 1}.`
        : d < 0
          ? `Ce taux recule de ${-d} points par rapport à la séquence ${seq - 1}.`
          : `Ce taux est stable par rapport à la séquence ${seq - 1}.`,
    );
  }
  if (Math.abs(r.rateGirls - r.rateBoys) >= 15) parts.push('L’écart entre filles et garçons est important.');
  parts.push(progress);
  parts.push(strategy(r));
  return parts.join(' ');
}

function strategy(r: RateSummary) {
  if (r.rate < 30)
    return 'Stratégie : séances de remédiation ciblées et reprise des notions de base avant la prochaine séquence.';
  if (r.rate < 50) return 'Stratégie : davantage d’exercices d’application et d’évaluations formatives.';
  return 'Stratégie : maintenir le rythme et proposer des activités d’intégration plus exigeantes.';
}

export function buildTeacherReport(input: TeacherReportInput): TeacherReportSection[] {
  const { sequence: seq, classes } = input;
  const rated = classes.filter((c) => c.counts);
  const all = summarize(rated.map((c) => c.counts!));
  const weak = rated.filter((c) => summarize([c.counts!]).rate < 30).map((c) => c.name);
  const late = classes
    .filter((c) => c.progress.statusKey === 'late' || c.progress.statusKey === 'slightlyLate')
    .map((c) => c.name);
  const missing = classes.filter((c) => !c.counts).map((c) => c.name);

  const summary = rated.length
    ? `À la séquence ${seq}, ${all.evaluated} élèves ont été évalués dans ${rated.length} classe${rated.length > 1 ? 's' : ''} ; ${all.passed} ont obtenu 10 ou plus, soit ${all.rate} % de réussite (garçons ${all.rateBoys} %, filles ${all.rateGirls} %).`
    : `Aucun résultat n’est encore saisi pour la séquence ${seq}.`;
  const points = [
    weak.length ? `Classes sous 30 % : ${weak.join(', ')}.` : '',
    late.length ? `Classes en retard sur la fiche : ${late.join(', ')}.` : '',
    missing.length ? `Résultats à saisir : ${missing.join(', ')}.` : '',
  ].filter(Boolean);

  return [
    { key: 'summary', title: 'Bilan de la séquence', text: [summary, ...points].join('\n') },
    ...classes.map((c) => ({ key: `class:${c.name}`, title: c.name, text: classText(c, seq) })),
  ];
}
