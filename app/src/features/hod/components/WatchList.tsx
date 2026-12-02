// "Classes à suivre": classes late on their fiche or with a low success rate. Kept short on purpose.
import { View } from 'react-native';

import { AppText, Badge, Card, SectionTitle } from '@/components/ui';
import { rateTone, summarize } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export function watchList(classes: ClassOverview[], sequence: number) {
  return classes
    .map((c) => {
      const r = c.results[sequence];
      const rate = r ? summarize([r]).rate : null;
      const late = c.progress.status.key === 'late';
      return { c, rate, late, weak: rate !== null && rate < 30 };
    })
    .filter((x) => x.late || x.weak)
    .sort((a, b) => (a.rate ?? 100) - (b.rate ?? 100));
}

export function WatchList({ classes, sequence }: { classes: ClassOverview[]; sequence: number }) {
  const list = watchList(classes, sequence);
  return (
    <Card>
      <SectionTitle
        title="Classes à suivre"
        sub={
          list.length
            ? 'En retard sur la fiche ou moins de 30 % de réussite.'
            : 'Aucune classe en difficulté.'
        }
      />
      {list.slice(0, 6).map(({ c, rate, late }) => (
        <View
          key={c.cls.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingVertical: 10,
            borderTopWidth: 1,
            borderColor: colors.border,
            flexWrap: 'wrap',
          }}
        >
          <View style={{ flexGrow: 1, flexBasis: 140 }}>
            <AppText variant="h3">{c.cls.name}</AppText>
            <AppText variant="small">{c.teacher?.fullName ?? '—'}</AppText>
          </View>
          {late ? <Badge label={c.progress.status.label} tone={c.progress.status.tone} /> : null}
          {rate !== null ? <Badge label={`${rate} %`} tone={rateTone(rate)} /> : null}
        </View>
      ))}
    </Card>
  );
}
