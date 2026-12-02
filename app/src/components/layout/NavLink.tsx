import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { colors, radius, touch } from '@/theme';

import type { NavItem } from './types';

type Props = { item: NavItem; active: boolean; onPress: () => void };

export function NavLink({ item, active, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: touch,
        paddingHorizontal: 12,
        borderRadius: radius.md,
        backgroundColor: active ? colors.sidebarActive : pressed ? 'rgba(255,255,255,0.05)' : 'transparent',
      })}
    >
      <Icon name={item.icon} size={18} color={active ? colors.white : colors.sidebarMuted} />
      <AppText
        weight={active ? 'bold' : 'medium'}
        color={active ? colors.white : colors.sidebarText}
        style={{ flex: 1 }}
      >
        {item.label}
      </AppText>
      {active ? (
        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.onNavySoft }} />
      ) : null}
    </Pressable>
  );
}
