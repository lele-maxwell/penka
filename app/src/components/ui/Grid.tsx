// Simple wrapping rows: children sit side by side on wide screens and stack on phones.
import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';

export function Row({ children, gap = 16, style }: { children: ReactNode; gap?: number; style?: ViewStyle }) {
  return <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap }, style]}>{children}</View>;
}

export function Col({
  children,
  min = 300,
  grow = 1,
  style,
}: {
  children: ReactNode;
  min?: number;
  grow?: number;
  style?: ViewStyle;
}) {
  return (
    <View style={[{ flexGrow: grow, flexBasis: min, minWidth: Math.min(min, 280) }, style]}>{children}</View>
  );
}
