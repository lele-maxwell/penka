// White rounded panel. `edge` adds a coloured top line, `lift` rises on hover, `i` slides it in.
import { View, type ViewProps } from 'react-native';

import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds, shadows } from '@/theme';

import { toneLook, type Tone } from './tones';

type Props = ViewProps & {
  pad?: number;
  tone?: 'white' | 'navy' | 'soft';
  edge?: Tone;
  lift?: boolean;
  i?: number;
};

const bg = { white: colors.card, navy: colors.navy, soft: colors.light };

export function Card({ pad = 20, tone = 'white', edge, lift, i, style, ...rest }: Props) {
  const { isPhone } = useBreakpoint();
  const p = isPhone && pad > 16 ? 16 : pad;
  const data: Record<string, string> = {};
  if (lift) data.lift = '1';
  if (i !== undefined) Object.assign(data, { a: 'up', d: String(Math.min(10, i)) });
  if (tone === 'navy') data.inkBg = '1';
  return (
    <View
      {...(Object.keys(data).length ? ds(data) : {})}
      {...rest}
      style={[
        {
          backgroundColor: bg[tone],
          borderRadius: isPhone ? 16 : 18,
          padding: p,
          borderWidth: tone === 'white' ? 1 : 0,
          borderColor: colors.border,
        },
        tone === 'white' ? shadows.card : null,
        edge ? { borderTopWidth: 3, borderTopColor: toneLook[edge].edge } : null,
        style,
      ]}
    />
  );
}
