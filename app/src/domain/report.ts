// Draft of the Rapport du Conseil d'Enseignement, written from the numbers ("Rédigé par le système").
// Pure function: the same input always gives the same text. The HOD then reads and edits it.
import { summarize, type RateSummary } from './rates';

export type ReportClass = {
  name: string;
  level: string;
  teacher: string;
  counts?: Parameters<typeof summarize>[0][number];
  progress: { done: number; expected: number; total: number; statusKey: string; statusLabel: string };
};

export type ReportInput = {
  schoolName: string;
  subjectName: string;
  schoolYear: string;
  sequence: number;
  classes: ReportClass[];
};

export type ReportSection = {
  key: 'intro' | 'results' | 'progress' | 'difficulties' | 'resolutions';
  title: string;
  text: string;
};

const list = (names: string[]) =>
  names.length <= 1 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}`;

function resultsText(all: RateSummary, rated: { c: ReportClass; s: RateSummary }[], seq: number) {
  if (!rated.length) return `Aucun résultat n’a encore été saisi pour la séquence ${seq}.`;
  const best = [...rated].sort((a, b) => b.s.rate - a.s.rate)[0];
  const worst = [...rated].sort((a, b) => a.s.rate - b.s.rate)[0];
  const gap = all.rateGirls - all.rateBoys;
  const gender =
    Math.abs(gap) < 3
      ? 'Les garçons et les filles réussissent de façon comparable'
      : gap > 0
        ? `Les filles réussissent mieux que les garçons (${all.rateGirls} % contre ${all.rateBoys} %)`
        : `Les garçons réussissent mieux que les filles (${all.rateBoys} % contre ${all.rateGirls} %)`;
  return (
    `À la séquence ${seq}, ${all.evaluated} élèves ont été évalués dans ${rated.length} classe${rated.length > 1 ? 's' : ''}. ` +
    `${all.passed} ont obtenu une moyenne supérieure ou égale à 10, soit un taux de réussite de ${all.rate} %. ` +
    `${gender}. La meilleure classe est la ${best.c.name} (${best.s.rate} %), la plus faible la ${worst.c.name} (${worst.s.rate} %).`
  );
}

export function buildReport(input: ReportInput): ReportSection[] {
  const { sequence: seq, classes } = input;
  const rated = classes.filter((c) => c.counts).map((c) => ({ c, s: summarize([c.counts!]) }));
  const all = summarize(rated.map((r) => r.c.counts!));
  const done = classes.reduce((a, c) => a + c.progress.done, 0);
  const total = classes.reduce((a, c) => a + c.progress.total, 0);
  const late = classes.filter(
    (c) => c.progress.statusKey === 'late' || c.progress.statusKey === 'slightlyLate',
  );
  const onTrack = classes.length - late.length;
  const weak = rated.filter((r) => r.s.rate < 30);
  const missing = classes.filter((c) => !c.counts);

  const difficulties: string[] = [];
  if (weak.length)
    difficulties.push(`Taux de réussite inférieur à 30 % en ${list(weak.map((w) => w.c.name))}.`);
  if (late.length)
    difficulties.push(`Retard sur la fiche de progression en ${list(late.map((c) => c.name))}.`);
  if (missing.length)
    difficulties.push(`Résultats non encore saisis pour ${list(missing.map((c) => c.name))}.`);

  const resolutions: string[] = [
    ...weak.map((w) => `Organiser des séances de remédiation en ${w.c.name} (responsable : ${w.c.teacher}).`),
    ...late.map(
      (c) =>
        `Prévoir un rattrapage en ${c.name} pour rejoindre la fiche (${c.progress.expected - c.progress.done} leçon(s) de retard).`,
    ),
  ];
  if (!resolutions.length)
    resolutions.push('Maintenir le rythme actuel et poursuivre le suivi de chaque classe.');

  return [
    {
      key: 'intro',
      title: 'Introduction',
      text: `Le Conseil d’Enseignement de ${input.subjectName} du ${input.schoolName} s’est réuni pour faire le bilan de la séquence ${seq} de l’année scolaire ${input.schoolYear} : résultats des élèves, couverture des programmes et mesures à prendre.`,
    },
    { key: 'results', title: 'Résultats de la séquence', text: resultsText(all, rated, seq) },
    {
      key: 'progress',
      title: 'Couverture des programmes',
      text: `${done} leçons sur ${total} ont été faites dans l’ensemble des classes (${total ? Math.round((done / total) * 100) : 0} %). ${onTrack} classe${onTrack > 1 ? 's sont' : ' est'} à jour ou en avance sur la fiche de progression nationale${late.length ? `, ${late.length} en retard` : ''}.`,
    },
    {
      key: 'difficulties',
      title: 'Difficultés relevées',
      text: difficulties.length ? difficulties.join(' ') : 'Aucune difficulté particulière n’a été relevée.',
    },
    { key: 'resolutions', title: 'Résolutions', text: resolutions.join('\n') },
  ];
}
