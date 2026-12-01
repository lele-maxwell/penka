import { View, type ViewStyle } from 'react-native';

import { colors, radius } from '@/theme';

import { AppText } from './AppText';

export type Tone = 'navy' | 'green' | 'amber' | 'red' | 'grey';

const tones: Record<Tone, { bg: string; fg: string }> = {
  navy: { bg: colors.light, fg: colors.accent },
  green: { bg: colors.greenBg, fg: colors.green },
  amber: { bg: colors.amberBg, fg: colors.amber },
  red: { bg: colors.redBg, fg: colors.red },
  grey: { bg: colors.mutedBg, fg: colors.muted },
};

type Props = { label: string; tone?: Tone; dot?: boolean; style?: ViewStyle };

export function Badge({ label, tone = 'navy', dot, style }: Props) {
  const t = tones[tone];
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          alignSelf: 'flex-start',
          backgroundColor: t.bg,
          borderRadius: radius.pill,
          paddingHorizontal: 10,
          paddingVertical: 4,
        },
        style,
      ]}
    >
      {dot ? <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: t.fg }} /> : null}
      <AppText weight="bold" color={t.fg} style={{ fontSize: 11.5 }}>
        {label}
      </AppText>
    </View>
  );
}
