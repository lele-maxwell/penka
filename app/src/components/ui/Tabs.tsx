// Segmented tabs (e.g. "Enseignants / Classes"). Scrolls sideways on small phones.
import { Pressable, ScrollView, View } from 'react-native';

import { colors, radius } from '@/theme';

import { AppText } from './AppText';

export type TabItem<K extends string> = { key: K; label: string };

type Props<K extends string> = { tabs: TabItem<K>[]; value: K; onChange: (k: K) => void };

export function Tabs<K extends string>({ tabs, value, onChange }: Props<K>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View
        accessibilityRole="tablist"
        style={{
          flexDirection: 'row',
          backgroundColor: colors.mutedBg,
          borderRadius: radius.pill,
          padding: 4,
        }}
      >
        {tabs.map((t) => {
          const on = t.key === value;
          return (
            <Pressable
              key={t.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => onChange(t.key)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: radius.pill,
                backgroundColor: on ? colors.white : 'transparent',
              }}
            >
              <AppText
                weight={on ? 'bold' : 'semibold'}
                color={on ? colors.navy : colors.muted}
                style={{ fontSize: 13 }}
              >
                {t.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
