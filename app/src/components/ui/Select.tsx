// Pick one option from a short list, shown as pills (prototype "Pick"): the chosen one is navy.
import { Pressable, View } from 'react-native';

import { colors, ds } from '@/theme';

import { AppText } from './AppText';

export type SelectOption<K extends string> = { key: K; label: string; sub?: string };

type Props<K extends string> = {
  label: string;
  options: SelectOption<K>[];
  value: K;
  onChange: (k: K) => void;
};

export function Select<K extends string>({ label, options, value, onChange }: Props<K>) {
  return (
    <View style={{ gap: 8 }}>
      <AppText variant="label">{label}</AppText>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {options.map((o) => {
          const on = o.key === value;
          return (
            <Pressable
              key={o.key}
              {...ds({ press: '1' })}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => onChange(o.key)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                paddingHorizontal: 13,
                paddingVertical: 8,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: on ? colors.navy : colors.border,
                backgroundColor: on ? colors.navy : colors.white,
              }}
            >
              <AppText weight="semibold" color={on ? colors.white : colors.textSoft} style={{ fontSize: 13 }}>
                {o.label}
              </AppText>
              {o.sub ? (
                <AppText color={on ? colors.sidebarText : colors.muted} style={{ fontSize: 12 }}>
                  {o.sub}
                </AppText>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
