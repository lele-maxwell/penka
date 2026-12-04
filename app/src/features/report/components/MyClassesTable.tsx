// "Mes classes" in the teacher's report: lessons done against the fiche and the séquence counts.
// Uses the shared Table (expandable rows on phones).
import { AppText, Table } from '@/components/ui';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { rateOf } from '../../teacher/components/format';

export function MyClassesTable({ classes, sequence: s }: { classes: ClassOverview[]; sequence: number }) {
  return (
    <Table
      head={['Classe', 'Leçons', 'Évalués', '≥ 10', 'Taux G', 'Taux F', 'Taux']}
      flex={[1.5, 1, 1, 1, 1, 1, 1]}
      rows={classes.map((c) => {
        const r = rateOf(c.results[s]);
        const lessons = `${c.progress.done}/${c.progress.expected}`;
        if (!r) return [c.cls.name, lessons, '—', '—', '—', '—', '—'];
        return [
          c.cls.name,
          lessons,
          r.evaluated,
          r.passed,
          `${r.rateBoys}%`,
          `${r.rateGirls}%`,
          <AppText
            key="t"
            mono
            weight="bold"
            color={r.rate < 30 ? colors.alert : colors.text}
            style={{ fontSize: 13 }}
          >
            {`${r.rate}%`}
          </AppText>,
        ];
      })}
    />
  );
}
