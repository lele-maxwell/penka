// "Taux de réussite par niveau": previous séquence (light) next to the current one (navy).
import { GroupedBars, Legend } from '@/components/charts';
import { Card, SectionTitle } from '@/components/ui';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

import { levelsIn, sumOf } from './stats';

export function LevelRates({ classes, sequence: s }: { classes: ClassOverview[]; sequence: number }) {
  const levels = levelsIn(classes);
  const at = (seq: number) =>
    levels.map((l) => {
      const sum = sumOf(
        classes.filter((c) => c.cls.level === l),
        seq,
      );
      return sum.classes ? sum.rate : null;
    });
  const prev = s > 1;
  return (
    <Card i={5}>
      <SectionTitle
        title="Taux de réussite par niveau"
        sub={prev ? `Séquence ${s - 1} et séquence ${s}` : `Séquence ${s}`}
        right={
          <Legend
            items={[
              ...(prev ? [{ color: colors.pale, label: `Séq. ${s - 1}` }] : []),
              { color: colors.navy, label: `Séq. ${s}` },
            ]}
          />
        }
      />
      <GroupedBars
        label="Taux de réussite par niveau"
        categories={levels}
        threshold={{ value: 30, label: 'Seuil 30 %' }}
        series={[
          ...(prev ? [{ label: `Séq. ${s - 1}`, color: colors.pale, values: at(s - 1) }] : []),
          { label: `Séq. ${s}`, color: colors.navy, values: at(s) },
        ]}
      />
    </Card>
  );
}
