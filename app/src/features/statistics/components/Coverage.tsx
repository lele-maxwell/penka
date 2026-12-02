// Share of the fiche done per class, with a marker where the class should be this week.
import { HBars } from '@/components/charts';
import { Card, SectionTitle } from '@/components/ui';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

const toneColor = { navy: colors.accent, green: colors.green, amber: colors.amberSolid, red: colors.red };

export function Coverage({ classes }: { classes: ClassOverview[] }) {
  return (
    <Card>
      <SectionTitle
        title="Couverture des fiches"
        sub="Part des leçons faites. Trait foncé : où la classe devrait être."
      />
      <HBars
        items={classes.map((c) => ({
          label: c.cls.name,
          value: c.progress.donePct,
          marker: c.progress.expectedPct,
          sub: `${c.progress.done}/${c.progress.total}`,
          color: toneColor[c.progress.status.tone],
        }))}
      />
    </Card>
  );
}
