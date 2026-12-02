import { View, type ViewStyle } from 'react-native';

import { radius } from '@/theme';

import { AppText } from './AppText';
import { toneLook, type Tone } from './tones';

export type { Tone };

type Props = { label: string; tone?: Tone; dot?: boolean; style?: ViewStyle };

export function Badge({ label, tone = 'navy', dot, style }: Props) {
  const t = toneLook[tone];
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
          alignSelf: 'flex-start',
          flexShrink: 0,
          backgroundColor: t.bg,
          borderRadius: radius.pill,
          paddingHorizontal: 8,
          paddingVertical: 3,
        },
        style,
      ]}
    >
      {dot ? <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: t.fg }} /> : null}
      <AppText weight="bold" color={t.fg} style={{ fontSize: 11.5, lineHeight: 15 }} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}
