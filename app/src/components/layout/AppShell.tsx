// The frame around every signed-in screen.
// Computers: navy sidebar + white top bar. Phones and tablets: navy top bar + tab bar at the bottom.
import { usePathname, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import { BottomTabs, moreItems } from './BottomTabs';
import { DeptSelector } from './DeptSelector';
import { DesktopTopBar } from './DesktopTopBar';
import { MobileTopBar } from './MobileTopBar';
import { Popover } from './Popover';
import { Sidebar } from './Sidebar';
import type { NavSection, ShellUser } from './types';

type Props = {
  sections: NavSection[];
  user: ShellUser;
  onSignOut: () => void;
  /** The department in use and its school, shown in the selector. */
  department: { name: string; school: string };
  /** True when the person has several departments (the selector shows ▾). */
  canSwitch: boolean;
  /** Content of the department menu. `close` hides it. */
  menu: (close: () => void) => ReactNode;
  /** Small card at the bottom of the sidebar. */
  sidebarFooter?: ReactNode;
  /** Extra lines in the phone account panel (above "Se déconnecter"). */
  accountExtra?: ReactNode;
  children: ReactNode;
};

// "/hod" is active only on "/hod"; "/hod/analyses" is active on itself and its sub-pages.
export function isActivePath(pathname: string, href: string) {
  const depth = href.split('/').filter(Boolean).length;
  if (depth <= 1) return pathname === href;
  return pathname === href || pathname.startsWith(href + '/');
}

export function AppShell(p: Props) {
  const { isDesktop } = useBreakpoint();
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState<null | 'dept' | 'account' | 'more'>(null);

  const items = p.sections.flatMap((s) => s.items);
  const isActive = (h: string) => isActivePath(pathname, h);
  const close = () => setOpen(null);
  const go = (href: string) => {
    close();
    router.push(href as never);
  };

  if (isDesktop) {
    return (
      <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.background }}>
        <Sidebar
          sections={p.sections}
          isActive={isActive}
          onNavigate={go}
          footer={p.sidebarFooter}
          user={p.user}
          onSignOut={p.onSignOut}
          collapsed={collapsed}
          onCollapse={setCollapsed}
        />
        <View style={{ flex: 1 }}>
          <DesktopTopBar
            selector={
              <DeptSelector
                department={p.department.name}
                school={p.department.school}
                canSwitch={p.canSwitch}
                open={open === 'dept'}
                onPress={() => setOpen(open === 'dept' ? null : 'dept')}
              />
            }
          />
          <View style={{ flex: 1 }}>{p.children}</View>
          {open === 'dept' ? (
            <Popover onClose={close} style={{ top: 58, left: 24, width: 360 }}>
              {p.menu(close)}
            </Popover>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.navy }}>
      <MobileTopBar
        department={p.department.name}
        school={p.department.school}
        canSwitch={p.canSwitch}
        userName={p.user.name}
        onOpen={() => setOpen(open === 'account' ? null : 'account')}
      />
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {p.children}
        {open === 'account' ? (
          <Popover
            dim
            onClose={close}
            style={{ right: 10, top: 6, width: 330, maxWidth: '94%', borderRadius: 18, padding: 8 }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 12,
                borderBottomWidth: 1,
                borderColor: colors.border,
                marginBottom: 6,
              }}
            >
              <Avatar name={p.user.name} size={40} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <AppText weight="extrabold" color={colors.text} style={{ fontSize: 14.5 }} numberOfLines={1}>
                  {p.user.name}
                </AppText>
                <AppText color={colors.muted} style={{ fontSize: 12.5 }} numberOfLines={1}>
                  {p.user.subtitle}
                </AppText>
              </View>
            </View>
            {p.menu(close)}
            {p.accountExtra}
            <Pressable
              {...ds({ press: '1' })}
              accessibilityRole="button"
              onPress={() => {
                close();
                p.onSignOut();
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingHorizontal: 14,
                paddingVertical: 13,
                borderRadius: 12,
                backgroundColor: colors.background,
                marginTop: 4,
              }}
            >
              <Icon name="logout" size={18} color={colors.red} />
              <AppText weight="bold" color={colors.red} style={{ flex: 1, fontSize: 14.5 }}>
                Se déconnecter
              </AppText>
            </Pressable>
          </Popover>
        ) : null}
        {open === 'more' ? (
          <Popover
            dim
            onClose={close}
            style={{ left: 10, right: 10, bottom: 82, borderRadius: 20, padding: 8 }}
          >
            {moreItems(items).map((n) => {
              const on = isActive(n.href);
              return (
                <Pressable
                  key={n.href}
                  {...ds({ press: '1' })}
                  onPress={() => go(n.href)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingHorizontal: 14,
                    paddingVertical: 13,
                    borderRadius: 14,
                    backgroundColor: on ? colors.light : 'transparent',
                  }}
                >
                  <Icon name={n.icon} size={19} color={on ? colors.navy : colors.textSoft} />
                  <AppText
                    weight={on ? 'bold' : 'medium'}
                    color={colors.text}
                    style={{ flex: 1, fontSize: 15 }}
                  >
                    {n.label}
                  </AppText>
                </Pressable>
              );
            })}
          </Popover>
        ) : null}
        <BottomTabs
          items={items}
          isActive={isActive}
          onNavigate={go}
          moreOpen={open === 'more'}
          onMore={() => setOpen(open === 'more' ? null : 'more')}
        />
      </View>
    </SafeAreaView>
  );
}
