// Tab bar at the bottom of the screen on phones and tablets. After four entries, a "Plus" tab opens the rest.
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { colors, ds } from '@/theme';

import type { NavItem } from './types';

type Props = {
  items: NavItem[];
  isActive: (href: string) => boolean;
  onNavigate: (href: string) => void;
  moreOpen: boolean;
  onMore: () => void;
};

export const MORE = '__plus';

export function BottomTabs({ items, isActive, onNavigate, moreOpen, onMore }: Props) {
  const main = items.length > 5 ? items.slice(0, 4) : items;
  const extra = items.length > 5 ? items.slice(4) : [];
  const tabs: NavItem[] = [
    ...main,
    ...(extra.length ? [{ href: MORE, label: 'Plus', icon: 'menu' as const }] : []),
  ];
  return (
    <View
      {...ds({ blur: '1' })}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.96)',
        borderTopWidth: 1,
        borderColor: colors.border,
        paddingTop: 6,
        paddingBottom: 10,
      }}
    >
      {tabs.map((n) => {
        const on =
          n.href === MORE ? moreOpen || extra.some((x) => isActive(x.href)) : isActive(n.href) && !moreOpen;
        return (
          <Pressable
            key={n.href}
            {...ds({ press: '1' })}
            accessibilityRole="tab"
            accessibilityLabel={n.label}
            accessibilityState={{ selected: on }}
            onPress={() => (n.href === MORE ? onMore() : onNavigate(n.href))}
            style={{ flex: 1, alignItems: 'center', paddingVertical: 4, minHeight: 52 }}
          >
            <View
              style={{
                paddingHorizontal: 14,
                paddingVertical: 4,
                borderRadius: 999,
                backgroundColor: on ? colors.light : 'transparent',
              }}
            >
              <Icon name={n.icon} size={19} color={on ? colors.navy : colors.muted} />
            </View>
            <AppText
              weight={on ? 'bold' : 'medium'}
              color={on ? colors.navy : colors.muted}
              style={{ fontSize: 10.5, lineHeight: 14, marginTop: 3 }}
              numberOfLines={1}
            >
              {n.short ?? n.label.split(' ')[0]}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

/** The extra entries, shown in a panel above the tab bar when "Plus" is open. */
export function moreItems(items: NavItem[]) {
  return items.length > 5 ? items.slice(4) : [];
}
