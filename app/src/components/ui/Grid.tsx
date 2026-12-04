// Simple wrapping rows: children sit side by side on wide screens and stack on phones.
import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';

import { useBreakpoint } from '@/hooks/useBreakpoint';

export function Row({ children, gap = 16, style }: { children: ReactNode; gap?: number; style?: ViewStyle }) {
  const { isPhone } = useBreakpoint();
  const g = isPhone && gap > 12 ? 12 : gap;
  return <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: g }, style]}>{children}</View>;
}

export function Col({
  children,
  min = 280,
  grow = 1,
  style,
}: {
  children: ReactNode;
  min?: number;
  grow?: number;
  style?: ViewStyle;
}) {
  return (
    <View
      style={[
        { flexGrow: grow, flexBasis: min, flexShrink: 1, maxWidth: '100%', minWidth: Math.min(min, 260) },
        style,
      ]}
    >
      {children}
    </View>
  );
}
