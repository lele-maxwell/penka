// Only with the mock API: two profile cards (teacher / head of department) that fill the form.
import { Pressable, View, type PressableStateCallbackType } from 'react-native';

import { isMockApi } from '@/api';
import { DEMO_PASSWORD } from '@/api/mock';
import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { colors, ds } from '@/theme';

const ACCOUNTS: { email: string; title: string; desc: string; icon: IconName }[] = [
  {
    email: 'enseignant@penka.demo',
    title: 'Enseignant',
    desc: 'Mes classes et ma progression',
    icon: 'book',
  },
  {
    email: 'hod@penka.demo',
    title: 'Chef de département',
    desc: 'Supervision du département',
    icon: 'users',
  },
];

type State = PressableStateCallbackType & { hovered?: boolean };
type Props = { selected: string; onPick: (email: string, password: string) => void };

export function DemoAccounts({ selected, onPick }: Props) {
  if (!isMockApi) return null;
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      {ACCOUNTS.map((a) => {
        const on = selected === a.email;
        return (
          <Pressable
            key={a.email}
            {...ds({ press: '1' })}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            onPress={() => onPick(a.email, DEMO_PASSWORD)}
            style={({ hovered }: State) => ({
              flex: 1,
              borderWidth: 1.5,
              borderColor: on ? colors.accent : hovered ? '#C9D3F2' : colors.border,
              backgroundColor: on ? colors.light : colors.white,
              borderRadius: 18,
              padding: 14,
            })}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  backgroundColor: on ? colors.accent : colors.mutedBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name={a.icon} size={17} color={on ? colors.white : colors.muted} />
              </View>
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
                  <View
                    {...ds({ a: 'pop' })}
                    style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent }}
                  />
                ) : null}
              </View>
            </View>
            <AppText variant="h3" style={{ marginTop: 12 }}>
              {a.title}
            </AppText>
            <AppText variant="small" style={{ marginTop: 2 }}>
              {a.desc}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
