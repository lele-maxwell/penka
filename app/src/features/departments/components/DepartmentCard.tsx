import { Pressable, View, type PressableStateCallbackType } from 'react-native';

import type { MyDepartment } from '@/api';
import { Icon } from '@/components/icons/Icon';
import { AppText, Badge } from '@/components/ui';
import { colors, ds } from '@/theme';

export const roleLabel = (r: MyDepartment['role']) => (r === 'hod' ? 'Chef de département' : 'Enseignant');

type State = PressableStateCallbackType & { hovered?: boolean };

export function DepartmentCard({
  item,
  onPress,
  active,
}: {
  item: MyDepartment;
  onPress: () => void;
  active?: boolean;
}) {
  const d = item.department;
  return (
    <Pressable
      {...ds({ press: '1', lift: '1' })}
      accessibilityRole="button"
      accessibilityLabel={`${d.subjectName} – ${d.schoolName}`}
      onPress={onPress}
      style={({ hovered }: State) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 14,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: active ? colors.navy : hovered ? colors.light2 : colors.border,
        backgroundColor: active ? colors.light : colors.white,
      })}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <AppText
          weight="bold"
          color={colors.text}
          style={{ fontSize: 15 }}
        >{`Département ${d.subjectName}`}</AppText>
        <AppText
          color={colors.muted}
          style={{ fontSize: 13 }}
        >{`${d.schoolName}, ${d.town} · ${d.schoolYear}`}</AppText>
      </View>
      <Badge label={roleLabel(item.role)} tone={item.role === 'hod' ? 'blue' : 'grey'} />
      <Icon name="arrowRight" size={16} color={colors.muted} />
    </Pressable>
  );
}
