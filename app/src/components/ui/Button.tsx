// Pill button. Kinds follow the prototype: navy (primary), steel blue (accent), white outline,
// white on navy (white), plain link (ghost), and red text (danger).
import {
  ActivityIndicator,
  Pressable,
  View,
  type PressableStateCallbackType,
  type ViewStyle,
} from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds, radius, shadows } from '@/theme';

import { AppText } from './AppText';

type Kind = 'primary' | 'accent' | 'secondary' | 'outline' | 'white' | 'ghost' | 'danger';

type Props = {
  label: string;
  onPress?: () => void;
  kind?: Kind;
  icon?: IconName;
  iconRight?: IconName;
  small?: boolean;
  big?: boolean;
  disabled?: boolean;
  loading?: boolean;
  full?: boolean;
  style?: ViewStyle;
};

const look: Record<Kind, { bg: string; fg: string; border: string; hover: string }> = {
  primary: { bg: colors.navy, fg: colors.white, border: colors.navy, hover: '#22355C' },
  accent: { bg: colors.accent, fg: colors.white, border: colors.accent, hover: '#2C4778' },
  secondary: { bg: colors.white, fg: colors.navy, border: colors.navy, hover: colors.light },
  outline: { bg: colors.white, fg: colors.navy, border: colors.navy, hover: colors.light },
  white: { bg: colors.white, fg: colors.navy, border: colors.white, hover: '#F1F4FA' },
  ghost: { bg: 'transparent', fg: colors.navy, border: 'transparent', hover: colors.light },
  danger: { bg: colors.white, fg: colors.red, border: colors.redBg, hover: colors.redBg },
};

type State = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

export function Button({
  label,
  onPress,
  kind = 'primary',
  icon,
  iconRight,
  small,
  big,
  disabled,
  loading,
  full,
  style,
}: Props) {
  const l = look[kind];
  const off = disabled || loading;
  const { isPhone } = useBreakpoint();
  const solid = kind === 'primary' || kind === 'accent';
  const iconSize = small ? 14 : 16;
  return (
    <Pressable
      {...ds({ press: '1' })}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      disabled={!!off}
      onPress={onPress}
      style={({ hovered, focused }: State) => [
        {
          paddingHorizontal: small ? 12 : big ? 22 : 18,
          paddingVertical: small ? 8 : big ? 14 : 12,
          minHeight: isPhone ? 44 : small ? 36 : 44,
          borderRadius: radius.pill,
          borderWidth: 1,
          justifyContent: 'center',
          alignItems: 'center',
          alignSelf: full ? 'stretch' : 'flex-start',
          backgroundColor: hovered && !off ? l.hover : l.bg,
          borderColor: l.border,
          opacity: off ? 0.55 : 1,
        },
        solid ? shadows.button : null,
        // Keyboard focus: a steel-blue ring around the button.
        focused ? { borderColor: colors.accent, borderWidth: 2 } : null,
        style,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {loading ? <ActivityIndicator size="small" color={l.fg} /> : null}
        {!loading && icon ? <Icon name={icon} size={iconSize} color={l.fg} /> : null}
        <AppText weight="semibold" color={l.fg} style={{ fontSize: small ? 13 : 14, lineHeight: 18 }}>
          {label}
        </AppText>
        {iconRight ? <Icon name={iconRight} size={iconSize} color={l.fg} /> : null}
      </View>
    </Pressable>
  );
}
