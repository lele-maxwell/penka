// Navy side panel on computers: logo, grouped links, a small card (`footer`), and the signed-in person.
// It can fold down to icons only.
import type { ReactNode } from 'react';
import { Pressable, ScrollView, View, type PressableStateCallbackType } from 'react-native';

import { LogoMark } from '@/components/brand/Logo';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { colors, ds } from '@/theme';

import { NavLink } from './NavLink';
import type { NavSection, ShellUser } from './types';

type Props = {
  sections: NavSection[];
  isActive: (href: string) => boolean;
  onNavigate: (href: string) => void;
  footer?: ReactNode;
  user: ShellUser;
  onSignOut: () => void;
  collapsed: boolean;
  onCollapse: (v: boolean) => void;
};
type State = PressableStateCallbackType & { hovered?: boolean };

export function Sidebar({
  sections,
  isActive,
  onNavigate,
  footer,
  user,
  onSignOut,
  collapsed,
  onCollapse,
}: Props) {
  return (
    <View
      style={{
        width: collapsed ? 72 : 256,
        backgroundColor: colors.navy,
        borderRightWidth: 1,
        borderColor: colors.sidebarBorder,
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flex: 1 }}>
        <View
          style={{
            height: 60,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingHorizontal: collapsed ? 19 : 16,
            borderBottomWidth: 1,
            borderColor: colors.sidebarBorder,
          }}
        >
          <Pressable
            disabled={!collapsed}
            onPress={() => onCollapse(false)}
            accessibilityLabel={collapsed ? 'Déplier le menu' : undefined}
          >
            <LogoMark size={34} onNavy />
          </Pressable>
          {!collapsed ? (
            <>
              <View style={{ flex: 1 }}>
                <AppText
                  weight="extrabold"
                  color={colors.white}
                  style={{ fontSize: 17, lineHeight: 21, letterSpacing: -0.3 }}
                >
                  Penka
                </AppText>
                <AppText color={colors.sidebarMuted} style={{ fontSize: 10.5, lineHeight: 13 }}>
                  Suivi pédagogique
                </AppText>
              </View>
              <Pressable
                {...ds({ press: '1' })}
                accessibilityLabel="Replier le menu"
                onPress={() => onCollapse(true)}
                style={({ hovered }: State) => ({
                  padding: 6,
                  borderRadius: 6,
                  backgroundColor: hovered ? colors.sidebarActive : 'transparent',
                })}
              >
                <Icon name="panel" size={16} color={colors.sidebarMuted} />
              </Pressable>
            </>
          ) : null}
        </View>
        {collapsed ? (
          <Pressable
            {...ds({ press: '1' })}
            accessibilityLabel="Déplier le menu"
            onPress={() => onCollapse(false)}
            style={({ hovered }: State) => ({
              alignSelf: 'center',
              marginTop: 12,
              width: 40,
              height: 36,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: colors.sidebarBorder,
              backgroundColor: hovered ? colors.sidebarActive : 'transparent',
            })}
          >
            <Icon name="arrowRight" size={16} color={colors.white} />
          </Pressable>
        ) : null}
        <ScrollView contentContainerStyle={{ paddingHorizontal: 12, paddingTop: 22 }}>
          {sections.map((s, i) => (
            <View key={s.title ?? i} style={{ marginBottom: 22 }}>
              {!collapsed && s.title ? (
                <AppText
                  variant="label"
                  color={colors.sidebarMuted}
                  style={{ paddingHorizontal: 10, marginBottom: 12 }}
                >
                  {s.title}
                </AppText>
              ) : null}
              {s.items.map((it) => (
                <NavLink
                  key={it.href}
                  item={it}
                  collapsed={collapsed}
                  active={isActive(it.href)}
                  onPress={() => onNavigate(it.href)}
                />
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
      <View style={{ padding: 12 }}>
        {!collapsed ? footer : null}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: 10,
            paddingTop: 12,
            borderTopWidth: 1,
            borderColor: colors.sidebarBorder,
          }}
        >
          <Avatar name={user.name} />
          {!collapsed ? (
            <>
              <View style={{ flex: 1 }}>
                <AppText weight="bold" color={colors.white} style={{ fontSize: 13 }} numberOfLines={1}>
                  {user.name}
                </AppText>
                <AppText
                  color={colors.sidebarMuted}
                  style={{ fontSize: 11.5, lineHeight: 15 }}
                  numberOfLines={1}
                >
                  {user.subtitle}
                </AppText>
              </View>
              <Pressable
                {...ds({ press: '1' })}
                accessibilityRole="button"
                accessibilityLabel="Se déconnecter"
                onPress={onSignOut}
                style={({ hovered }: State) => ({
                  padding: 7,
                  borderRadius: 6,
                  backgroundColor: hovered ? colors.sidebarActive : 'transparent',
                })}
              >
                <Icon name="logout" size={16} color={colors.sidebarMuted} />
              </Pressable>
            </>
          ) : null}
        </View>
      </View>
    </View>
  );
}
