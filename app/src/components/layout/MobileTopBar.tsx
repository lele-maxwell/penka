// Navy bar on phones and tablets: logo, page title, department line, and the account button.
import { Pressable, View } from 'react-native';

import { LogoMark } from '@/components/brand/Logo';
import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { colors, ds } from '@/theme';

type Props = { title: string; subtitle: string; userName: string; onAccount: () => void };

export function MobileTopBar({ title, subtitle, userName, onAccount }: Props) {
  return (
    <View
      style={{
        height: 58,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        backgroundColor: colors.navy,
        zIndex: 30,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1, minWidth: 0 }}>
        <LogoMark size={32} onNavy />
        <View style={{ flexShrink: 1, minWidth: 0 }}>
          <AppText
            weight="extrabold"
            color={colors.white}
            style={{ fontSize: 15.5, lineHeight: 20, letterSpacing: -0.2 }}
            numberOfLines={1}
          >
            {title}
          </AppText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View
              {...ds({ pulse: '1' })}
              style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.pale }}
            />
            <AppText color={colors.sidebarMuted} style={{ fontSize: 11.5, lineHeight: 15 }} numberOfLines={1}>
              {subtitle}
            </AppText>
          </View>
        </View>
      </View>
      <Pressable
        {...ds({ press: '1' })}
        accessibilityLabel="Mon compte"
        onPress={onAccount}
        style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
      >
        <Avatar name={userName} size={34} />
      </Pressable>
    </View>
  );
}
