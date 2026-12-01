import { ActivityIndicator, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { colors, radius, touch } from '@/theme';

import { AppText } from './AppText';

type Kind = 'primary' | 'secondary' | 'ghost' | 'danger';

type Props = {
  label: string;
  onPress?: () => void;
  kind?: Kind;
  icon?: IconName;
  iconRight?: IconName;
  small?: boolean;
  disabled?: boolean;
  loading?: boolean;
  full?: boolean;
  style?: ViewStyle;
};

const look: Record<Kind, { bg: string; fg: string; border: string }> = {
  primary: { bg: colors.navy, fg: colors.white, border: colors.navy },
  secondary: { bg: colors.white, fg: colors.navy, border: colors.border },
  ghost: { bg: 'transparent', fg: colors.accent, border: 'transparent' },
  danger: { bg: colors.white, fg: colors.red, border: colors.redBg },
};

export function Button({
  label,
  onPress,
  kind = 'primary',
  icon,
  iconRight,
  small,
  disabled,
  loading,
  full,
  style,
}: Props) {
  const l = look[kind];
  const off = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      disabled={!!off}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        small ? styles.small : null,
        full ? styles.full : null,
        { backgroundColor: l.bg, borderColor: l.border, opacity: off ? 0.55 : pressed ? 0.85 : 1 },
        style,
      ]}
    >
      <View style={styles.row}>
        {loading ? <ActivityIndicator size="small" color={l.fg} /> : null}
        {!loading && icon ? <Icon name={icon} size={small ? 14 : 16} color={l.fg} /> : null}
        <AppText weight="bold" color={l.fg} style={{ fontSize: small ? 13 : 14 }}>
          {label}
        </AppText>
        {iconRight ? <Icon name={iconRight} size={small ? 14 : 16} color={l.fg} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: touch,
    paddingHorizontal: 18,
    borderRadius: radius.pill,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  small: { minHeight: 36, paddingHorizontal: 14 },
  full: { alignSelf: 'stretch' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
