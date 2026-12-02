// White bar above the page on computers: page title, the department line (opens the switcher),
// and status pills on the right (`right`).
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { colors, ds } from '@/theme';

type Props = {
  title: string;
  subtitle: string;
  countLabel?: string;
  onSubtitle?: () => void;
  right?: ReactNode;
};

export function DesktopTopBar({ title, subtitle, countLabel, onSubtitle, right }: Props) {
  return (
    <View
      {...ds({ blur: '1' })}
      style={{
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        paddingHorizontal: 28,
        borderBottomWidth: 1,
        borderColor: colors.border,
        backgroundColor: 'rgba(255,255,255,0.92)',
        zIndex: 20,
      }}
    >
      <View style={{ flexShrink: 1 }}>
        <AppText
          weight="extrabold"
          color={colors.text}
          style={{ fontSize: 15, lineHeight: 19, letterSpacing: -0.2 }}
          numberOfLines={1}
        >
          {title}
        </AppText>
        <Pressable
          {...ds({ press: '1' })}
          accessibilityLabel="Changer de département"
          onPress={onSubtitle}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
        >
          <AppText color={colors.muted} style={{ fontSize: 11.5, lineHeight: 15 }} numberOfLines={1}>
            {subtitle}
          </AppText>
          {countLabel ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 2,
                marginLeft: 4,
                paddingHorizontal: 6,
                paddingVertical: 1,
                borderRadius: 999,
                backgroundColor: colors.light,
              }}
            >
              <AppText weight="bold" color={colors.accent} style={{ fontSize: 10.5, lineHeight: 14 }}>
                {countLabel}
              </AppText>
              <Icon name="chevronDown" size={12} color={colors.accent} />
            </View>
          ) : null}
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>{right}</View>
    </View>
  );
}
