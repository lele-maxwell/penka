// One entry of the navy sidebar. The active one has a lighter background and a white bar on the left.
import { Pressable, View, type PressableStateCallbackType } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { colors, ds } from '@/theme';

import type { NavItem } from './types';

type Props = { item: NavItem; active: boolean; collapsed?: boolean; onPress: () => void };
type State = PressableStateCallbackType & { hovered?: boolean };

export function NavLink({ item, active, collapsed, onPress }: Props) {
  return (
    <Pressable
      {...ds({ nav: '1' })}
      accessibilityRole="link"
      accessibilityLabel={item.label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ hovered }: State) => ({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'flex-start',
        gap: 11,
        paddingHorizontal: 10,
        paddingVertical: 9,
        marginBottom: 2,
        borderRadius: 12,
        backgroundColor: active ? colors.sidebarActive : hovered ? colors.sidebarHover : 'transparent',
      })}
    >
      {active ? (
        <View
          style={{
            position: 'absolute',
            left: -12,
            top: 8,
            bottom: 8,
            width: 3,
            borderRadius: 2,
            backgroundColor: colors.white,
          }}
        />
      ) : null}
      <Icon name={item.icon} size={18} color={active ? colors.white : colors.sidebarMuted} />
      {!collapsed ? (
        <AppText
          weight={active ? 'bold' : 'medium'}
          color={active ? colors.white : colors.sidebarText}
          style={{ flex: 1, fontSize: 13.5, lineHeight: 18 }}
        >
          {item.label}
        </AppText>
      ) : null}
      {!collapsed && item.badge ? (
        <View
          style={{
            backgroundColor: colors.accent,
            borderRadius: 999,
            minWidth: 20,
            height: 20,
            paddingHorizontal: 5,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AppText weight="extrabold" color={colors.white} style={{ fontSize: 10.5 }}>
            {item.badge}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}
