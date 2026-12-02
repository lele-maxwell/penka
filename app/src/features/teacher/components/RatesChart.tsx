// Card: success rate per class for one séquence, boys / girls / total, with the 30 % line.
import { GroupedBars, Legend } from '@/components/charts';
import { Card, SectionTitle } from '@/components/ui';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

import { rateOf, shortClass } from './format';

type Props = { classes: ClassOverview[]; sequence: number; title?: string; sub?: string; i?: number };

export const SEX_LEGEND = [
  { color: colors.boys, label: 'Garçons' },
  { color: colors.girls, label: 'Filles' },
  { color: colors.total, label: 'Total' },
];

export function RatesChart({ classes, sequence, title = 'Taux de réussite par classe', sub, i = 5 }: Props) {
  const rates = classes.map((c) => rateOf(c.results[sequence]));
  return (
    <Card i={i}>
      <SectionTitle
        title={title}
        sub={sub ?? `Séquence ${sequence} · élèves ayant 10/20 ou plus`}
        right={<Legend items={SEX_LEGEND} />}
      />
      <GroupedBars
        label={`${title}, séquence ${sequence}`}
        categories={classes.map((c) => shortClass(c.cls.name))}
        threshold={{ value: 30, label: 'Seuil 30 %' }}
        series={[
          { label: 'Garçons', color: colors.boys, values: rates.map((r) => r?.rateBoys ?? null) },
          { label: 'Filles', color: colors.girls, values: rates.map((r) => r?.rateGirls ?? null) },
          { label: 'Total', color: colors.total, values: rates.map((r) => r?.rate ?? null) },
        ]}
      />
    </Card>
  );
}
