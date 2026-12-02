// Success rate per level (6e … Tle), all classes of the level together.
import { GroupedBars } from '@/components/charts';
import { AppText, Card, SectionTitle } from '@/components/ui';
import { LEVELS } from '@/domain/levels';
import { summarize } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export function RatesByLevel({ classes, sequence }: { classes: ClassOverview[]; sequence: number }) {
  const levels = LEVELS.map((l) => ({
    l,
    rows: classes
      .filter((c) => c.cls.level === l)
      .map((c) => c.results[sequence])
      .filter((r) => r !== undefined),
  }))
    .filter((x) => x.rows.length)
    .map((x) => ({ l: x.l, s: summarize(x.rows) }));
  return (
    <Card>
      <SectionTitle title={`Taux de réussite par niveau · séquence ${sequence}`} />
      {levels.length ? (
        <GroupedBars
          label={`Taux de réussite par niveau, séquence ${sequence}`}
          categories={levels.map((x) => x.l)}
          threshold={50}
          series={[
            { label: 'Garçons', color: colors.boys, values: levels.map((x) => x.s.rateBoys) },
            { label: 'Filles', color: colors.girls, values: levels.map((x) => x.s.rateGirls) },
            { label: 'Total', color: colors.total, values: levels.map((x) => x.s.rate) },
          ]}
        />
      ) : (
        <AppText>Aucun résultat saisi pour cette séquence.</AppText>
      )}
    </Card>
  );
}
