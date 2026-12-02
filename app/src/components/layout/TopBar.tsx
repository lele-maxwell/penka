// Navy bar on phones: menu button and logo. The menu opens the same content as the sidebar.
import { Pressable, View } from 'react-native';

import { Logo } from '@/components/brand/Logo';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { colors, touch } from '@/theme';

export function TopBar({ onMenu, subtitle }: { onMenu: () => void; subtitle?: string }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 12,
        minHeight: 56,
        backgroundColor: colors.navy,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Ouvrir le menu"
        onPress={onMenu}
        style={{ width: touch, height: touch, alignItems: 'center', justifyContent: 'center' }}
      >
        <Icon name="menu" color={colors.white} />
      </Pressable>
      <Logo size={26} onNavy />
      {subtitle ? (
        <AppText
          variant="small"
          color={colors.sidebarText}
          numberOfLines={1}
          style={{ flex: 1, textAlign: 'right' }}
        >
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}
