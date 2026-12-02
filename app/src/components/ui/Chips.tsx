// A row of choice chips (e.g. levels 6e … Tle). Wraps on computers, scrolls sideways on phones.
import { Pressable, ScrollView, View, type PressableStateCallbackType } from 'react-native';

import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import { AppText } from './AppText';

export type ChipItem<K extends string> = { key: K; label: string };

type Props<K extends string> = { items: ChipItem<K>[]; value: K; onChange: (k: K) => void };

type State = PressableStateCallbackType & { hovered?: boolean };

export function Chips<K extends string>({ items, value, onChange }: Props<K>) {
  const { isPhone: n } = useBreakpoint();
  const chips = items.map((it) => {
    const on = it.key === value;
    return (
      <Pressable
        key={it.key}
        {...ds({ press: '1' })}
        accessibilityRole="button"
        accessibilityState={{ selected: on }}
        onPress={() => onChange(it.key)}
        style={({ hovered }: State) => ({
          paddingHorizontal: n ? 14 : 12,
          paddingVertical: n ? 9 : 7,
          borderRadius: n ? 999 : 8,
          borderWidth: 1,
          borderColor: on ? colors.navy : hovered ? '#C9D5E4' : colors.border,
          backgroundColor: on ? colors.navy : colors.white,
        })}
      >
        <AppText weight="semibold" color={on ? colors.white : colors.textSoft} style={{ fontSize: 13 }}>
          {it.label}
        </AppText>
      </Pressable>
    );
  });
  if (!n) return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{chips}</View>;
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginHorizontal: -16, flexGrow: 0 }}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
    >
      {chips}
    </ScrollView>
  );
}
