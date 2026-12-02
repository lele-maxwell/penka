import { Row, StatCard } from '@/components/ui';
import { summarize } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export function RateCards({ classes, sequence }: { classes: ClassOverview[]; sequence: number }) {
  const rows = classes.map((c) => c.results[sequence]).filter((r) => r !== undefined);
  const s = summarize(rows);
  const v = (n: number) => (rows.length ? n : '–');
  const u = rows.length ? '%' : undefined;
  return (
    <Row gap={12}>
      <StatCard
        label="Réussite totale"
        value={v(s.rate)}
        unit={u}
        hint={`${s.passed} / ${s.evaluated} élèves`}
      />
      <StatCard
        label="Garçons"
        value={v(s.rateBoys)}
        unit={u}
        color={colors.boys}
        hint={`${s.passedBoys} / ${s.evaluatedBoys}`}
      />
      <StatCard
        label="Filles"
        value={v(s.rateGirls)}
        unit={u}
        color={colors.girls}
        hint={`${s.passedGirls} / ${s.evaluatedGirls}`}
      />
      <StatCard label="Classes saisies" value={`${rows.length}/${classes.length}`} />
    </Row>
  );
}
