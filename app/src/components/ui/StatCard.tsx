// A key number: label, big value, one quiet line under it. No icon, no coloured pill.
// tone 'red' (a real problem) only turns the line under the number muted red.
import { View } from 'react-native';

import type { IconName } from '@/components/icons/Icon';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds, shadows } from '@/theme';

import { AppText } from './AppText';
import type { Tone } from './tones';

type Props = {
  label: string;
  value: string | number;
  unit?: string;
  hint?: string;
  /** Kept for older screens; not drawn any more. */
  icon?: IconName;
  tone?: Tone;
  color?: string;
  i?: number;
};

export function StatCard({ label, value, unit, hint, tone, color = colors.text, i = 0 }: Props) {
  const { isPhone: n } = useBreakpoint();
  return (
    <View
      {...ds({ a: 'up', d: String(i), lift: '1' })}
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: n ? 16 : 18,
          borderWidth: 1,
          borderColor: colors.border,
          padding: n ? 14 : 18,
          flexGrow: 1,
          flexBasis: n ? 140 : 170,
          minWidth: n ? 130 : 140,
          overflow: 'hidden',
        },
        shadows.card,
      ]}
    >
      <AppText
        weight="semibold"
        color={colors.muted}
        style={{ fontSize: n ? 12 : 12.5, lineHeight: n ? 15 : 17 }}
        numberOfLines={2}
      >
        {label}
      </AppText>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: n ? 8 : 10 }}>
        <AppText
          mono
          weight="extrabold"
          color={color}
          style={{ fontSize: n ? 26 : 32, lineHeight: n ? 32 : 38, letterSpacing: -0.5 }}
        >
          {value}
        </AppText>
        {unit ? (
          <AppText
            mono
            weight="semibold"
            color={colors.muted}
            style={{ fontSize: n ? 13 : 15, marginLeft: 3 }}
          >
            {unit}
          </AppText>
        ) : null}
      </View>
      {hint ? (
        <AppText
          color={tone === 'red' ? colors.alert : colors.muted}
          style={{ marginTop: n ? 4 : 6, fontSize: n ? 11.5 : 12, lineHeight: 16 }}
          numberOfLines={2}
        >
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}
