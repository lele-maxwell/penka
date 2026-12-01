import { View, type ViewProps } from 'react-native';

import { colors, radius, shadows } from '@/theme';

type Props = ViewProps & { pad?: number; tone?: 'white' | 'navy' | 'soft' };

const bg = { white: colors.card, navy: colors.navy, soft: colors.light };

export function Card({ pad = 20, tone = 'white', style, ...rest }: Props) {
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: bg[tone],
          borderRadius: radius.lg,
          padding: pad,
          borderWidth: tone === 'white' ? 1 : 0,
          borderColor: colors.border,
        },
        tone === 'white' ? shadows.card : null,
        style,
      ]}
    />
  );
}
