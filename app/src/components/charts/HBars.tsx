// Horizontal bars, one per row (e.g. fiche coverage per class), with an optional "expected" marker.
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { colors } from '@/theme';

type Item = { label: string; value: number; marker?: number; sub?: string; color?: string };

export function HBars({ items, unit = '%' }: { items: Item[]; unit?: string }) {
  return (
    <View style={{ gap: 14 }}>
      {items.map((it) => (
        <View key={it.label} style={{ gap: 6 }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
            <AppText weight="semibold" color={colors.text} style={{ flex: 1 }} numberOfLines={1}>
              {it.label}
            </AppText>
            {it.sub ? <AppText variant="small">{it.sub}</AppText> : null}
            <AppText weight="bold" color={colors.text}>{`${it.value}${unit}`}</AppText>
          </View>
          <ProgressBar value={it.value} marker={it.marker} color={it.color ?? colors.accent} />
        </View>
      ))}
    </View>
  );
}
