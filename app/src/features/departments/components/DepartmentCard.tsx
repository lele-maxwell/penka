import { Pressable, View } from 'react-native';

import type { MyDepartment } from '@/api';
import { Icon } from '@/components/icons/Icon';
import { AppText, Badge } from '@/components/ui';
import { colors, radius, shadows } from '@/theme';

export const roleLabel = (r: MyDepartment['role']) => (r === 'hod' ? 'Chef de département' : 'Enseignant');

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
      accessibilityRole="button"
      accessibilityLabel={`${d.schoolName} – ${d.subjectName}`}
      onPress={onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          padding: 16,
          borderRadius: radius.lg,
          borderWidth: 1.5,
          borderColor: active ? colors.navy : colors.border,
          backgroundColor: pressed ? colors.light : colors.white,
        },
        shadows.card,
      ]}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: radius.md,
          backgroundColor: colors.light,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name="building" color={colors.navy} />
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <AppText variant="h3">{`${d.schoolName} – ${d.subjectName}`}</AppText>
        <AppText variant="small">{`${d.town} · ${d.schoolYear}`}</AppText>
        <Badge label={roleLabel(item.role)} tone={item.role === 'hod' ? 'navy' : 'grey'} />
      </View>
      <Icon name="arrowRight" size={18} color={colors.muted} />
    </Pressable>
  );
}
