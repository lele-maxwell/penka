// Top of the sidebar: the department in use. Tapping it opens the list to switch (decision 0005).
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { colors, radius } from '@/theme';

import { useDepartments } from '../DepartmentProvider';

import { roleLabel } from './DepartmentCard';

export function DepartmentSwitcher() {
  const router = useRouter();
  const { active, list } = useDepartments();
  if (!active) return null;
  const several = (list?.length ?? 0) > 1;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Changer de département"
      onPress={() => router.push('/departements')}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        padding: 12,
        borderRadius: radius.md,
        backgroundColor: pressed ? colors.sidebarActive : 'rgba(255,255,255,0.05)',
        borderWidth: 1,
        borderColor: colors.sidebarBorder,
      })}
    >
      <View style={{ flex: 1 }}>
        <AppText weight="bold" color={colors.white} numberOfLines={2}>
          {`${active.department.schoolName}`}
        </AppText>
        <AppText variant="small" color={colors.sidebarMuted} numberOfLines={1}>
          {`${active.department.subjectName} · ${roleLabel(active.role)}`}
        </AppText>
      </View>
      <Icon name={several ? 'swap' : 'chevronDown'} size={16} color={colors.sidebarMuted} />
    </Pressable>
  );
}
