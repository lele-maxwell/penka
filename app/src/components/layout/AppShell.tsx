// The frame around every signed-in screen: sidebar on large screens, top bar + slide-in menu on phones.
import { usePathname, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors } from '@/theme';

import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import type { NavSection, ShellUser } from './types';

type Props = {
  sections: NavSection[];
  sidebarTop?: ReactNode;
  user: ShellUser;
  onSignOut: () => void;
  phoneSubtitle?: string;
  children: ReactNode;
};

// "/hod" is active only on "/hod"; "/hod/analyses" is active on itself and its sub-pages.
export function isActivePath(pathname: string, href: string) {
  const depth = href.split('/').filter(Boolean).length;
  if (depth <= 1) return pathname === href;
  return pathname === href || pathname.startsWith(href + '/');
}

export function AppShell({ sections, sidebarTop, user, onSignOut, phoneSubtitle, children }: Props) {
  const { isDesktop } = useBreakpoint();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (href: string) => {
    setMenuOpen(false);
    router.push(href as never);
  };
  const sidebar = (
    <Sidebar
      sections={sections}
      isActive={(h) => isActivePath(pathname, h)}
      onNavigate={go}
      top={sidebarTop}
      user={user}
      onSignOut={onSignOut}
    />
  );

  if (isDesktop) {
    return (
      <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.background }}>
        <View style={{ width: 264 }}>{sidebar}</View>
        <View style={{ flex: 1 }}>{children}</View>
      </View>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.navy }}>
      <TopBar onMenu={() => setMenuOpen(true)} subtitle={phoneSubtitle} />
      <View style={{ flex: 1, backgroundColor: colors.background }}>{children}</View>
      <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <SafeAreaView style={{ width: 290, maxWidth: '86%', backgroundColor: colors.navy }}>
            {sidebar}
          </SafeAreaView>
          <Pressable
            accessibilityLabel="Fermer le menu"
            onPress={() => setMenuOpen(false)}
            style={{ flex: 1, backgroundColor: 'rgba(17,27,49,0.45)' }}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}
