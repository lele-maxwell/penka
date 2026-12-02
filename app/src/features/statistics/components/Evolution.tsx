// How the success rate moves from séquence to séquence (all the given classes together).
import { Legend, LineChart } from '@/components/charts';
import { Card, SectionTitle } from '@/components/ui';
import { summarize } from '@/domain/rates';
import { SEQUENCES } from '@/domain/school-year';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

type Props = { classes: ClassOverview[]; upTo: number; title?: string; sub?: string; i?: number };

export function Evolution({
  classes,
  title = 'Évolution du taux de réussite',
  sub = 'Par séquence, toutes mes classes',
  i = 7,
}: Props) {
  const per = SEQUENCES.map((s) => {
    const rows = classes.map((c) => c.results[s]).filter((r) => r !== undefined);
    return rows.length ? summarize(rows) : null;
  });
  return (
    <Card i={i} style={{ flex: 1 }}>
      <SectionTitle
        title={title}
        sub={sub}
        right={
          <Legend
            items={[
              { color: colors.total, label: 'Total' },
              { color: colors.girls, label: 'Filles' },
              { color: colors.boys, label: 'Garçons' },
            ]}
          />
        }
      />
      <LineChart
        label={title}
        labels={SEQUENCES.map((s) => `S${s}`)}
        series={[
          { label: 'Total', color: colors.total, values: per.map((p) => p?.rate ?? null) },
          { label: 'Filles', color: colors.girls, values: per.map((p) => p?.rateGirls ?? null) },
          { label: 'Garçons', color: colors.boys, values: per.map((p) => p?.rateBoys ?? null) },
        ]}
      />
    </Card>
  );
}
