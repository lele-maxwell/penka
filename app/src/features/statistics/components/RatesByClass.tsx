// Success rate per class for one séquence: boys, girls and total side by side.
import { GroupedBars } from '@/components/charts';
import { AppText, Card, SectionTitle } from '@/components/ui';
import { summarize } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export function RatesByClass({ classes, sequence }: { classes: ClassOverview[]; sequence: number }) {
  const withResults = classes.filter((c) => c.results[sequence]);
  const sums = withResults.map((c) => summarize([c.results[sequence]!]));
  return (
    <Card>
      <SectionTitle
        title={`Taux de réussite par classe · séquence ${sequence}`}
        sub="Élèves avec une moyenne ≥ 10 ÷ élèves évalués. Ligne pointillée : 50 %."
      />
      {withResults.length ? (
        <GroupedBars
          label={`Taux de réussite par classe, séquence ${sequence}`}
          categories={withResults.map((c) => c.cls.name)}
          threshold={50}
          series={[
            { label: 'Garçons', color: colors.boys, values: sums.map((s) => s.rateBoys) },
            { label: 'Filles', color: colors.girls, values: sums.map((s) => s.rateGirls) },
            { label: 'Total', color: colors.total, values: sums.map((s) => s.rate) },
          ]}
        />
      ) : (
        <AppText>Aucun résultat saisi pour cette séquence.</AppText>
      )}
    </Card>
  );
}
