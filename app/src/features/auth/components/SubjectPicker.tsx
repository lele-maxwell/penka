// Radio list of subjects with a badge saying whether Penka already has the national fiches.
import { Pressable, View } from 'react-native';

import type { Subject } from '@/api';
import { AppText, Badge } from '@/components/ui';
import { colors, ds } from '@/theme';

type Props = { subjects: Subject[]; value: string; onChange: (id: string) => void };

export function SubjectPicker({ subjects, value, onChange }: Props) {
  return (
    <View style={{ gap: 8 }}>
      <AppText variant="label">Matière</AppText>
      {subjects.map((s) => {
        const on = value === s.id;
        return (
          <Pressable
            key={s.id}
            {...ds({ press: '1' })}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            onPress={() => onChange(s.id)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              paddingHorizontal: 14,
              paddingVertical: 11,
              borderRadius: 14,
              borderWidth: 1.5,
              borderColor: on ? colors.accent : colors.border,
              backgroundColor: on ? colors.light : colors.white,
              opacity: s.fichesAvailable || on ? 1 : 0.8,
            }}
          >
            <View
              style={{
                width: 18,
                height: 18,
                borderRadius: 9,
                borderWidth: 1.5,
                borderColor: on ? colors.accent : '#C9D2DE',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {on ? (
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent }} />
              ) : null}
            </View>
            <AppText weight="semibold" color={colors.text} style={{ flex: 1, fontSize: 14 }}>
              {s.name}
            </AppText>
            <Badge
              label={s.fichesAvailable ? 'Fiches prêtes' : 'Bientôt'}
              tone={s.fichesAvailable ? 'green' : 'amber'}
            />
          </Pressable>
        );
      })}
    </View>
  );
}
