// A key number: short label and big value. The detail line opens on tap (progressive disclosure);
// it shows straight away only for a real problem (tone 'red'). Two tiles per row on phones.
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds, shadows } from '@/theme';

import { AppText } from './AppText';
import type { Tone } from './tones';

type Props = {
  label: string;
  value: string | number;
  unit?: string;
  hint?: string;
  /** Kept for older screens; not drawn any more. */
  icon?: IconName;
  tone?: Tone;
  color?: string;
  i?: number;
};

export function StatCard({ label, value, unit, hint, tone, color = colors.text, i = 0 }: Props) {
  const { isPhone: n } = useBreakpoint();
  const alert = tone === 'red';
  const [open, setOpen] = useState(false);
  const shown = !!hint && (open || alert);
  return (
    <Pressable
      {...ds({ a: 'up', d: String(i), lift: '1' })}
      accessibilityRole={hint ? 'button' : undefined}
      accessibilityLabel={`${label} : ${value}${unit ? ` ${unit}` : ''}${hint ? `. ${hint}` : ''}`}
      accessibilityState={hint ? { expanded: shown } : undefined}
      disabled={!hint || alert}
      onPress={() => setOpen(!open)}
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: n ? 16 : 18,
          borderWidth: 1,
          borderColor: colors.border,
          padding: n ? 14 : 18,
          flexGrow: 1,
          flexBasis: n ? '40%' : 170,
          minWidth: n ? 0 : 140,
          overflow: 'hidden',
        },
        shadows.card,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <AppText
          weight="semibold"
          color={colors.muted}
          style={{ flex: 1, fontSize: n ? 12 : 12.5, lineHeight: 16 }}
          numberOfLines={1}
        >
          {label}
        </AppText>
        {hint && !alert ? (
          <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
            <Icon name="chevronDown" size={14} color={colors.muted} />
          </View>
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: n ? 6 : 10 }}>
        <AppText
          mono
          weight="extrabold"
          color={color}
          style={{ fontSize: n ? 26 : 32, lineHeight: n ? 32 : 38, letterSpacing: -0.5 }}
        >
          {value}
        </AppText>
        {unit ? (
          <AppText
            mono
            weight="semibold"
            color={colors.muted}
            style={{ fontSize: n ? 13 : 15, marginLeft: 3 }}
          >
            {unit}
          </AppText>
        ) : null}
      </View>
      {shown ? (
        <AppText
          {...ds({ a: 'fade' })}
          color={alert ? colors.alert : colors.muted}
          style={{ marginTop: n ? 4 : 6, fontSize: n ? 11.5 : 12, lineHeight: 16 }}
        >
          {hint}
        </AppText>
      ) : null}
    </Pressable>
  );
}
