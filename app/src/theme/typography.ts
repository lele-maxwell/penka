// Font: Plus Jakarta Sans (loaded in src/app/_layout.tsx). No serif, no italic accent words.
import type { TextStyle } from 'react-native';

import { colors } from './colors';

export const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

export type Weight = keyof typeof fontFamily;

export type TextVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'small' | 'label' | 'number';

export const textVariants: Record<TextVariant, TextStyle & { weight: Weight }> = {
  display: { fontSize: 34, lineHeight: 40, letterSpacing: -1, color: colors.text, weight: 'extrabold' },
  h1: { fontSize: 26, lineHeight: 32, letterSpacing: -0.6, color: colors.text, weight: 'extrabold' },
  h2: { fontSize: 20, lineHeight: 26, letterSpacing: -0.3, color: colors.text, weight: 'extrabold' },
  h3: { fontSize: 15, lineHeight: 21, color: colors.text, weight: 'bold' },
  body: { fontSize: 14, lineHeight: 22, color: colors.textSoft, weight: 'regular' },
  small: { fontSize: 12, lineHeight: 17, color: colors.muted, weight: 'regular' },
  label: { fontSize: 12, lineHeight: 16, color: colors.muted, weight: 'semibold' },
  number: {
    fontSize: 26,
    lineHeight: 30,
    color: colors.text,
    weight: 'extrabold',
    fontVariant: ['tabular-nums'],
  },
};
