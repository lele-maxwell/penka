// A row of choice chips (e.g. levels 6e … Tle). Scrolls sideways when it does not fit.
import { Pressable, ScrollView } from 'react-native';

import { colors, radius } from '@/theme';

import { AppText } from './AppText';

export type ChipItem<K extends string> = { key: K; label: string };

type Props<K extends string> = { items: ChipItem<K>[]; value: K; onChange: (k: K) => void };

export function Chips<K extends string>({ items, value, onChange }: Props<K>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      {items.map((it) => {
        const on = it.key === value;
        return (
          <Pressable
            key={it.key}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(it.key)}
            style={{
              paddingHorizontal: 14,
              minHeight: 36,
              justifyContent: 'center',
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: on ? colors.navy : colors.border,
              backgroundColor: on ? colors.navy : colors.white,
            }}
          >
            <AppText weight="semibold" color={on ? colors.white : colors.textSoft} style={{ fontSize: 13 }}>
              {it.label}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
