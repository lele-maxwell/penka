// One class on the teacher dashboard: fiche progress and the latest success rate.
import { Pressable, View } from 'react-native';

import { AppText, Badge, Card, ProgressBar } from '@/components/ui';
import { summarize, rateTone } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

type Props = { item: ClassOverview; sequence: number; onPress: () => void };

const toneColor = { green: colors.green, amber: colors.amber, red: colors.red };

export function ClassCard({ item, sequence, onPress }: Props) {
  const { cls, progress } = item;
  const res = item.results[sequence];
  const rate = res ? summarize([res]).rate : null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Classe ${cls.name}`}
      onPress={onPress}
      style={{ flexGrow: 1, flexBasis: 260 }}
    >
      <Card pad={16} style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
          <View style={{ flex: 1 }}>
            <AppText variant="h3">{cls.name}</AppText>
            <AppText variant="small">{`${cls.boys + cls.girls} élèves · ${cls.hoursPerWeek} h/semaine`}</AppText>
          </View>
          <Badge label={progress.status.label} tone={progress.status.tone} />
        </View>
        <View style={{ gap: 6 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <AppText variant="small">{`${progress.done} / ${progress.total} leçons`}</AppText>
            <AppText variant="small">{`attendu : ${progress.expected}`}</AppText>
          </View>
          <ProgressBar value={progress.donePct} marker={progress.expectedPct} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
          <AppText variant="small">{`Séquence ${sequence} :`}</AppText>
          {rate === null ? (
            <AppText variant="small" weight="bold" color={colors.amber}>
              résultats à saisir
            </AppText>
          ) : (
            <AppText weight="bold" color={toneColor[rateTone(rate)]}>{`${rate} % de réussite`}</AppText>
          )}
        </View>
      </Card>
    </Pressable>
  );
}
