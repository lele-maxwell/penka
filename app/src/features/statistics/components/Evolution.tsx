// How the success rate moves from séquence to séquence (all the given classes together).
import { LineChart } from '@/components/charts';
import { Card, SectionTitle } from '@/components/ui';
import { summarize } from '@/domain/rates';
import { SEQUENCES } from '@/domain/school-year';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export function Evolution({
  classes,
  upTo,
  title = 'Évolution par séquence',
}: {
  classes: ClassOverview[];
  upTo: number;
  title?: string;
}) {
  const seqs = SEQUENCES.filter((s) => s <= Math.max(upTo, 2));
  const per = seqs.map((s) => {
    const rows = classes.map((c) => c.results[s]).filter((r) => r !== undefined);
    return rows.length ? summarize(rows) : null;
  });
  return (
    <Card>
      <SectionTitle title={title} sub="Taux de réussite, garçons et filles." />
      <LineChart
        label={title}
        labels={seqs.map((s) => `S${s}`)}
        series={[
          { label: 'Garçons', color: colors.boys, values: per.map((p) => p?.rateBoys ?? null) },
          { label: 'Filles', color: colors.girls, values: per.map((p) => p?.rateGirls ?? null) },
          { label: 'Total', color: colors.total, values: per.map((p) => p?.rate ?? null) },
        ]}
      />
    </Card>
  );
}
