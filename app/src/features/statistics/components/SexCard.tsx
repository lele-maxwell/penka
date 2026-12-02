// "Garçons et filles": class sizes split by sex, and the success rate of each.
import { View } from 'react-native';

import { Donut, SplitBar } from '@/components/charts';
import { Card, SectionTitle } from '@/components/ui';
import { summarize } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export function SexCard({
  classes,
  sequence,
  i = 6,
}: {
  classes: ClassOverview[];
  sequence: number;
  i?: number;
}) {
  const boys = classes.reduce((s, c) => s + c.cls.boys, 0);
  const girls = classes.reduce((s, c) => s + c.cls.girls, 0);
  const a = summarize(classes.map((c) => c.results[sequence]).filter((r) => r !== undefined));
  return (
    <Card i={i} style={{ flex: 1 }}>
      <SectionTitle title="Garçons et filles" sub={`Séquence ${sequence} · élèves ayant 10/20 ou plus`} />
      <SplitBar boys={boys} girls={girls} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 }}>
        <Donut
          value={a.rateBoys}
          color={colors.boys}
          label="Garçons"
          sub={`${a.passedBoys} / ${a.evaluatedBoys}`}
          size={104}
        />
        <Donut
          value={a.rateGirls}
          color={colors.girls}
          label="Filles"
          sub={`${a.passedGirls} / ${a.evaluatedGirls}`}
          size={104}
        />
      </View>
    </Card>
  );
}
