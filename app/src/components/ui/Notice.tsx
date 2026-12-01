// A coloured message box inside a screen (information, warning, success).
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { colors, radius } from '@/theme';

import { AppText } from './AppText';

type Tone = 'info' | 'warning' | 'success' | 'error';

const look: Record<Tone, { bg: string; fg: string; icon: IconName }> = {
  info: { bg: colors.light, fg: colors.accent, icon: 'shield' },
  warning: { bg: colors.amberBg, fg: colors.amber, icon: 'alert' },
  success: { bg: colors.greenBg, fg: colors.green, icon: 'check' },
  error: { bg: colors.redBg, fg: colors.red, icon: 'alert' },
};

export function Notice({
  tone = 'info',
  children,
  icon,
}: {
  tone?: Tone;
  children: ReactNode;
  icon?: IconName;
}) {
  const l = look[tone];
  return (
    <View
      accessibilityRole={tone === 'error' ? 'alert' : undefined}
      style={{
        flexDirection: 'row',
        gap: 10,
        alignItems: 'flex-start',
        padding: 12,
        borderRadius: radius.md,
        backgroundColor: l.bg,
      }}
    >
      <Icon name={icon ?? l.icon} size={16} color={l.fg} />
      <AppText style={{ flex: 1, fontSize: 13, lineHeight: 19 }} color={l.fg} weight="medium">
        {children}
      </AppText>
    </View>
  );
}
