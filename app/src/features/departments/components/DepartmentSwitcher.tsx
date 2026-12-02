// The department menu (top bar on computers, account panel on phones): the person's departments,
// the one in use ticked. A person can belong to several departments (decision 0005).
import { useRouter } from 'expo-router';
import { Pressable, View, type PressableStateCallbackType } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { colors, ds } from '@/theme';

import { homeOf, useDepartments } from '../DepartmentProvider';

import { roleLabel } from './DepartmentCard';

type State = PressableStateCallbackType & { hovered?: boolean };

export function DepartmentMenu({ close }: { close: () => void }) {
  const router = useRouter();
  const { active, list, select } = useDepartments();
  return (
    <View>
      <AppText variant="label" style={{ paddingHorizontal: 12, paddingTop: 8, paddingBottom: 6 }}>
        Mes départements
      </AppText>
      {(list ?? []).map((d) => {
        const on = d.department.id === active?.department.id;
        return (
          <Pressable
            key={d.department.id}
            {...ds({ press: '1' })}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => {
              close();
              if (on) return;
              select(d.department.id);
              router.replace(homeOf(d) as never);
            }}
            style={({ hovered }: State) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              borderRadius: 12,
              backgroundColor: on ? colors.light : hovered ? '#F6F7FA' : 'transparent',
            })}
          >
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                backgroundColor: on ? colors.navy : colors.mutedBg,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="building" size={17} color={on ? colors.white : colors.textSoft} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <AppText weight="bold" color={colors.text} style={{ fontSize: 13.5 }} numberOfLines={1}>
                {`${d.department.subjectName} · ${d.department.schoolName}`}
              </AppText>
              <AppText color={colors.muted} style={{ fontSize: 12 }} numberOfLines={1}>
                {roleLabel(d.role)}
              </AppText>
            </View>
            {on ? <Icon name="check" size={16} color={colors.accent} /> : null}
          </Pressable>
        );
      })}
      <Pressable
        {...ds({ press: '1' })}
        accessibilityRole="link"
        onPress={() => {
          close();
          router.push('/departements');
        }}
        style={({ hovered }: State) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          paddingHorizontal: 12,
          paddingVertical: 10,
          borderRadius: 12,
          backgroundColor: hovered ? '#F6F7FA' : 'transparent',
        })}
      >
        <Icon name="plus" size={16} color={colors.accent} />
        <AppText weight="semibold" color={colors.accent} style={{ fontSize: 13 }}>
          Tous mes départements
        </AppText>
      </Pressable>
      <View
        style={{
          flexDirection: 'row',
          gap: 8,
          alignItems: 'flex-start',
          paddingHorizontal: 12,
          paddingTop: 10,
          paddingBottom: 8,
          marginTop: 6,
          borderTopWidth: 1,
          borderColor: colors.border,
        }}
      >
        <Icon name="shield" size={14} color={colors.muted} />
        <AppText color={colors.muted} style={{ flex: 1, fontSize: 11.5, lineHeight: 16 }}>
          Chaque département est privé. Ses données ne sont jamais visibles depuis un autre.
        </AppText>
      </View>
    </View>
  );
}
