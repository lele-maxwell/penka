// Pick one option from a short list, shown as tappable rows (phone friendly, no dropdown).
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { colors, radius, touch } from '@/theme';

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
    <View style={{ gap: 6 }}>
      <AppText variant="label" color={colors.textSoft}>
        {label}
      </AppText>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {options.map((o) => {
          const on = o.key === value;
          return (
            <Pressable
              key={o.key}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => onChange(o.key)}
              style={{
                minHeight: touch - 4,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                paddingHorizontal: 12,
                borderRadius: radius.md,
                borderWidth: 1.5,
                borderColor: on ? colors.navy : colors.border,
                backgroundColor: on ? colors.light : colors.white,
              }}
            >
              {on ? <Icon name="check" size={14} color={colors.navy} /> : null}
              <View>
                <AppText weight={on ? 'bold' : 'medium'} color={on ? colors.navy : colors.textSoft}>
                  {o.label}
                </AppText>
                {o.sub ? <AppText variant="small">{o.sub}</AppText> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
