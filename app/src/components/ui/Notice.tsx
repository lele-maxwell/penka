// A coloured message box inside a screen (information, warning, success).
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { colors } from '@/theme';

import { AppText } from './AppText';

type Tone = 'info' | 'warning' | 'success' | 'error';

const look: Record<Tone, { bg: string; fg: string; icon: IconName }> = {
  info: { bg: colors.background, fg: colors.textSoft, icon: 'shield' },
  warning: { bg: colors.background, fg: colors.textSoft, icon: 'alert' },
  success: { bg: colors.background, fg: colors.navy, icon: 'check' },
  error: { bg: colors.white, fg: colors.alert, icon: 'alert' },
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
        borderRadius: 12,
        backgroundColor: l.bg,
      }}
    >
      {tone === 'error' ? <Icon name={icon ?? l.icon} size={15} color={l.fg} /> : null}
      <AppText style={{ flex: 1, fontSize: 13, lineHeight: 19 }} color={l.fg} weight="regular">
        {children}
      </AppText>
    </View>
  );
}
