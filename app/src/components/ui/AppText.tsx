// The only text component used in screens: it applies the Penka font and text styles.
import { Text, type TextProps, type TextStyle } from 'react-native';

import { fontFamily, textVariants, type TextVariant, type Weight } from '@/theme';

type Props = TextProps & {
  variant?: TextVariant;
  weight?: Weight;
  color?: string;
  align?: TextStyle['textAlign'];
};

export function AppText({ variant = 'body', weight, color, align, style, ...rest }: Props) {
  const { weight: defaultWeight, ...base } = textVariants[variant];
  return (
    <Text
      {...rest}
      style={[
        base,
        { fontFamily: fontFamily[weight ?? defaultWeight] },
        color ? { color } : null,
        align ? { textAlign: align } : null,
        style,
      ]}
    />
  );
}
