// A key number on a dashboard: icon in a tinted square, label, big value, coloured hint pill.
import { View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds, shadows } from '@/theme';

import { AppText } from './AppText';
import { toneLook, type Tone } from './tones';

type Props = {
  label: string;
  value: string | number;
  unit?: string;
  hint?: string;
  icon?: IconName;
  tone?: Tone;
  color?: string;
  i?: number;
};

export function StatCard({
  label,
  value,
  unit,
  hint,
  icon,
  tone = 'blue',
  color = colors.text,
  i = 0,
}: Props) {
  const t = toneLook[tone];
  const { isPhone: n } = useBreakpoint();
  return (
    <View
      {...ds({ a: 'up', d: String(i), lift: '1' })}
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: n ? 16 : 18,
          borderWidth: 1,
          borderColor: colors.border,
          padding: n ? 14 : 16,
          flexGrow: 1,
          flexBasis: n ? 140 : 170,
          minWidth: n ? 130 : 140,
          overflow: 'hidden',
        },
        shadows.card,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: n ? 8 : 10 }}>
        {icon ? (
          <View
            style={{
              width: n ? 28 : 34,
              height: n ? 28 : 34,
              borderRadius: n ? 9 : 11,
              backgroundColor: t.bg,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name={icon} size={n ? 14 : 16} color={t.fg} />
          </View>
        ) : null}
        <AppText
          weight="semibold"
          color={colors.textSoft}
          style={{ flex: 1, fontSize: n ? 12 : 12.5, lineHeight: n ? 15 : 17 }}
          numberOfLines={n ? 2 : 3}
        >
          {label}
        </AppText>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: n ? 10 : 14 }}>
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
      {hint ? (
        <View
          style={{
            marginTop: n ? 6 : 8,
            alignSelf: 'flex-start',
            backgroundColor: t.bg,
            borderRadius: n ? 8 : 999,
            paddingHorizontal: 8,
            paddingVertical: 3,
            maxWidth: '100%',
          }}
        >
          <AppText
            weight="bold"
            color={t.fg}
            style={{ fontSize: n ? 11 : 11.5, lineHeight: 15 }}
            numberOfLines={2}
          >
            {hint}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}
