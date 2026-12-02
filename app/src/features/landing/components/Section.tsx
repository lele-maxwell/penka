// Building blocks of the home page: a centred column, a section with a blue eyebrow and a big title.
import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors } from '@/theme';

export function Inner({
  children,
  style,
  max = 1200,
}: {
  children: ReactNode;
  style?: ViewStyle;
  max?: number;
}) {
  const { isPhone } = useBreakpoint();
  return (
    <View
      style={[
        { width: '100%', maxWidth: max, alignSelf: 'center', paddingHorizontal: isPhone ? 16 : 32 },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Band({
  children,
  grey,
  onLayout,
}: {
  children: ReactNode;
  grey?: boolean;
  onLayout?: (y: number) => void;
}) {
  const { isDesktop } = useBreakpoint();
  return (
    <View
      onLayout={onLayout ? (e) => onLayout(e.nativeEvent.layout.y) : undefined}
      style={{
        paddingVertical: isDesktop ? 96 : 56,
        borderBottomWidth: 1,
        borderColor: colors.border,
        backgroundColor: grey ? colors.background : colors.white,
      }}
    >
      {children}
    </View>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return (
    <AppText weight="bold" color={colors.accent} style={{ fontSize: 14 }}>
      {children}
    </AppText>
  );
}

export function BigTitle({ children, style }: { children: string; style?: ViewStyle }) {
  const { isDesktop } = useBreakpoint();
  return (
    <AppText
      weight="bold"
      accessibilityRole="header"
      color={colors.text}
      style={[
        {
          fontSize: isDesktop ? 36 : 27,
          lineHeight: isDesktop ? 42 : 33,
          letterSpacing: isDesktop ? -1 : -0.8,
          marginTop: 10,
        },
        style,
      ]}
    >
      {children}
    </AppText>
  );
}
