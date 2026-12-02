import { View } from 'react-native';

import { colors } from '@/theme';

import { AppText } from './AppText';

// "NGUEMO Paul" -> "PN" (first name, then family name).
export function initialsOf(name: string) {
  const p = name.trim().split(/\s+/);
  return ((p[1]?.[0] ?? '') + (p[0]?.[0] ?? '')).toUpperCase() || '?';
}

/** Steel-blue circle with initials. `soft` is the light version used in lists. */
export function Avatar({
  name,
  size = 34,
  soft,
}: {
  name: string;
  size?: number;
  soft?: boolean;
  onNavy?: boolean;
}) {
  return (
    <View
      accessibilityLabel={name}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: soft ? colors.light : colors.accent,
        borderWidth: soft ? 0 : 2,
        borderColor: 'rgba(255,255,255,0.18)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AppText weight="bold" color={soft ? colors.navy : colors.white} style={{ fontSize: size / 2.9 }}>
        {initialsOf(name)}
      </AppText>
    </View>
  );
}
