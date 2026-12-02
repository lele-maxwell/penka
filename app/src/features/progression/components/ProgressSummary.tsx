import { View } from 'react-native';

import { AppText, Badge, Card, ProgressBar } from '@/components/ui';
import type { ClassProgress } from '@/domain/progress';
import { colors } from '@/theme';

export function ProgressSummary({
  name,
  progress,
  week,
}: {
  name: string;
  progress: ClassProgress;
  week: number;
}) {
  const gap = progress.status.gap;
  return (
    <Card style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <AppText variant="h2" style={{ flex: 1 }}>
          {name}
        </AppText>
        <Badge label={progress.status.label} tone={progress.status.tone} dot />
      </View>
      <ProgressBar value={progress.donePct} marker={progress.expectedPct} height={10} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
        <Figure label="Leçons faites" value={`${progress.done} / ${progress.total}`} />
        <Figure label={`Attendu en semaine ${week}`} value={String(progress.expected)} />
        <Figure
          label="Écart"
          value={gap > 0 ? `+${gap}` : String(gap)}
          color={gap < -1 ? colors.red : colors.text}
        />
      </View>
      <AppText variant="small">
        Le trait foncé sur la barre montre où la classe devrait être selon la fiche nationale.
      </AppText>
    </Card>
  );
}

function Figure({ label, value, color = colors.text }: { label: string; value: string; color?: string }) {
  return (
    <View>
      <AppText variant="small">{label}</AppText>
      <AppText weight="extrabold" color={color} style={{ fontSize: 18 }}>
        {value}
      </AppText>
    </View>
  );
}
