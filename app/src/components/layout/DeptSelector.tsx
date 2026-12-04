// The department in use, as one clear navy control: "SVTEEHB · Lycée bilingue des Collines ▾".
// The ▾ only shows when the person has more than one department; the control then opens the switcher.
import { Pressable, View, type PressableStateCallbackType } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { colors, ds } from '@/theme';

type Props = { department: string; school: string; canSwitch: boolean; open: boolean; onPress: () => void };
type State = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

export function DeptSelector({ department, school, canSwitch, open, onPress }: Props) {
  return (
    <Pressable
      {...ds({ press: '1' })}
      accessibilityRole="button"
      accessibilityLabel={`Département ${department}, ${school}${canSwitch ? '. Changer de département' : ''}`}
      accessibilityState={{ expanded: open }}
      onPress={onPress}
      style={({ hovered, focused }: State) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 44,
        maxWidth: 520,
        paddingHorizontal: 16,
        borderRadius: 999,
        backgroundColor: hovered || open ? '#22355C' : colors.navy,
        borderWidth: 2,
        borderColor: focused ? colors.pale : 'transparent',
      })}
    >
      <View style={{ flexShrink: 1, flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
        <AppText weight="bold" color={colors.white} style={{ fontSize: 14 }} numberOfLines={1}>
          {department}
        </AppText>
        <AppText color={colors.sidebarText} style={{ fontSize: 13, flexShrink: 1 }} numberOfLines={1}>
          {`· ${school}`}
        </AppText>
      </View>
      {canSwitch ? <Icon name="chevronDown" size={16} color={colors.white} /> : null}
    </Pressable>
  );
}
