import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { colors, touch } from '@/theme';

import { AppText } from './AppText';

type Props = { label: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean };

export function Checkbox({ label, checked, onChange, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      onPress={disabled ? undefined : () => onChange(!checked)}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: touch,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          borderWidth: 2,
          borderColor: checked ? colors.navy : colors.border,
          backgroundColor: checked ? colors.navy : colors.white,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked ? <Icon name="check" size={14} color={colors.white} strokeWidth={3} /> : null}
      </View>
      <AppText style={{ flex: 1 }}>{label}</AppText>
    </Pressable>
  );
}
