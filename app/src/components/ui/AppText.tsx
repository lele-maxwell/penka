// The only text component used in screens: it applies the Penka font and text styles.
// `mono` lines numbers up (tabular figures), like the prototype's numbers.
import { Text, type TextProps, type TextStyle } from 'react-native';

import { ds, fontFamily, textVariants, type TextVariant, type Weight } from '@/theme';

type Props = TextProps & {
  variant?: TextVariant;
  weight?: Weight;
  color?: string;
  align?: TextStyle['textAlign'];
  mono?: boolean;
};

export function AppText({ variant = 'body', weight, color, align, mono, style, ...rest }: Props) {
  const { weight: defaultWeight, ...base } = textVariants[variant];
  const isMono = mono ?? variant === 'number';
  return (
    <Text
      {...(isMono ? ds({ mono: '1' }) : {})}
      {...rest}
      style={[
        base,
        { fontFamily: fontFamily[weight ?? defaultWeight] },
        isMono ? { fontVariant: ['tabular-nums'] } : null,
        color ? { color } : null,
        align ? { textAlign: align } : null,
        style,
      ]}
    />
  );
}
