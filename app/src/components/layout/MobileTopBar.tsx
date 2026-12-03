// Navy bar on phones and tablets: the department in use (school small below) opens the menu,
// the round avatar on the right too.
import { Pressable, View } from 'react-native';

import { LogoMark } from '@/components/brand/Logo';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { colors, ds } from '@/theme';

import { ConnectionIcon } from './ConnectionIcon';

type Props = { department: string; school: string; canSwitch: boolean; userName: string; onOpen: () => void };

export function MobileTopBar({ department, school, canSwitch, userName, onOpen }: Props) {
  return (
    <View
      style={{
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 12,
        backgroundColor: colors.navy,
        zIndex: 30,
      }}
    >
      <LogoMark size={30} onNavy />
      <Pressable
        {...ds({ press: '1' })}
        accessibilityRole="button"
        accessibilityLabel={`Département ${department}, ${school}`}
        onPress={onOpen}
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: 44,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          paddingHorizontal: 12,
          borderRadius: 12,
          backgroundColor: 'rgba(255,255,255,0.10)',
        }}
      >
        <View style={{ flex: 1, minWidth: 0 }}>
          <AppText
            weight="bold"
            color={colors.white}
            style={{ fontSize: 14, lineHeight: 18 }}
            numberOfLines={1}
          >
            {department}
          </AppText>
          <AppText color={colors.sidebarMuted} style={{ fontSize: 11, lineHeight: 14 }} numberOfLines={1}>
            {school}
          </AppText>
        </View>
        {canSwitch ? <Icon name="chevronDown" size={16} color={colors.white} /> : null}
      </Pressable>
      <ConnectionIcon onNavy />
      <Pressable
        {...ds({ press: '1' })}
        accessibilityLabel="Mon compte"
        onPress={onOpen}
        style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
      >
        <Avatar name={userName} size={34} />
      </Pressable>
    </View>
  );
}
