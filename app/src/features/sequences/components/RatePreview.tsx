// Live success rates while typing the counts.
import { View } from 'react-native';

import { AppText } from '@/components/ui';
import type { CountsInput } from '@/domain/sequence-form';
import { pct } from '@/domain/rates';
import { colors, radius } from '@/theme';

const n = (s: string) => (/^\d+$/.test(s.trim()) ? Number(s) : 0);

export function RatePreview({ value }: { value: CountsInput }) {
  const eB = n(value.evaluatedBoys);
  const eG = n(value.evaluatedGirls);
  const pB = n(value.passedBoys);
  const pG = n(value.passedGirls);
  const items = [
    { label: 'Garçons', v: pct(pB, eB), color: colors.boys },
    { label: 'Filles', v: pct(pG, eG), color: colors.girls },
    { label: 'Total', v: pct(pB + pG, eB + eG), color: colors.navy },
  ];
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 8,
        padding: 12,
        borderRadius: radius.md,
        backgroundColor: colors.light,
      }}
      accessibilityLabel="Taux de réussite calculés"
    >
      {items.map((it) => (
        <View key={it.label} style={{ flex: 1, alignItems: 'center' }}>
          <AppText variant="small">{it.label}</AppText>
          <AppText weight="extrabold" color={it.color} style={{ fontSize: 20 }}>{`${it.v} %`}</AppText>
        </View>
      ))}
    </View>
  );
}
