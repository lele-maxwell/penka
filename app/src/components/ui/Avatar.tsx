import { View } from 'react-native';

import { colors } from '@/theme';

import { AppText } from './AppText';

// "NGUEMO Paul" -> "PN" (first name, then family name).
export function initialsOf(name: string) {
  const p = name.trim().split(/\s+/);
  return ((p[1]?.[0] ?? '') + (p[0]?.[0] ?? '')).toUpperCase() || '?';
}

export function Avatar({ name, size = 36, onNavy }: { name: string; size?: number; onNavy?: boolean }) {
  return (
    <View
      accessibilityLabel={name}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: onNavy ? colors.accent : colors.light,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AppText weight="bold" color={onNavy ? colors.white : colors.navy} style={{ fontSize: size * 0.36 }}>
        {initialsOf(name)}
      </AppText>
    </View>
  );
}
