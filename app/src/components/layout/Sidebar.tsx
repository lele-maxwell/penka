// Navy side panel: logo, department switcher (passed in as `top`), links, and the signed-in person.
import type { ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Logo } from '@/components/brand/Logo';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { colors } from '@/theme';

import { NavLink } from './NavLink';
import type { NavSection, ShellUser } from './types';

type Props = {
  sections: NavSection[];
  isActive: (href: string) => boolean;
  onNavigate: (href: string) => void;
  top?: ReactNode;
  user: ShellUser;
  onSignOut: () => void;
};

export function Sidebar({ sections, isActive, onNavigate, top, user, onSignOut }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.navy }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 18 }}>
        <View style={{ paddingHorizontal: 4, paddingTop: 4 }}>
          <Logo size={32} onNavy />
        </View>
        {top}
        {sections.map((s, i) => (
          <View key={s.title ?? i} style={{ gap: 2 }}>
            {s.title ? (
              <AppText
                variant="small"
                color={colors.sidebarMuted}
                style={{ paddingHorizontal: 12, marginBottom: 4 }}
              >
                {s.title}
              </AppText>
            ) : null}
            {s.items.map((it) => (
              <NavLink
                key={it.href}
                item={it}
                active={isActive(it.href)}
                onPress={() => onNavigate(it.href)}
              />
            ))}
          </View>
        ))}
      </ScrollView>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          padding: 16,
          borderTopWidth: 1,
          borderColor: colors.sidebarBorder,
        }}
      >
        <Avatar name={user.name} onNavy />
        <View style={{ flex: 1 }}>
          <AppText weight="bold" color={colors.white} numberOfLines={1}>
            {user.name}
          </AppText>
          <AppText variant="small" color={colors.sidebarMuted} numberOfLines={1}>
            {user.subtitle}
          </AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Se déconnecter"
          onPress={onSignOut}
          hitSlop={10}
        >
          <Icon name="logout" size={18} color={colors.sidebarMuted} />
        </Pressable>
      </View>
    </View>
  );
}
