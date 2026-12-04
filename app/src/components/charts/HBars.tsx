// Horizontal bars, one per row (e.g. class average, fiche coverage), with an optional "expected" marker.
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { anim, colors } from '@/theme';

import { rateColor } from './rateColors';

type Item = { label: string; value: number; marker?: number; sub?: string; color?: string };

export function HBars({ items, unit = '%', max = 100 }: { items: Item[]; unit?: string; max?: number }) {
  return (
    <View style={{ gap: 14 }}>
      {items.map((it, idx) => {
        const color = it.color ?? rateColor(it.value);
        return (
          <View key={it.label + idx}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 6,
                gap: 8,
              }}
            >
              <AppText
                weight="semibold"
                color={colors.text}
                style={{ fontSize: 13, flexShrink: 1 }}
                numberOfLines={1}
              >
                {it.label}
                {it.sub ? <AppText variant="small">{`  ${it.sub}`}</AppText> : null}
              </AppText>
              <AppText
                mono
                weight="bold"
                color={unit === '%' && !it.color && it.value < 30 ? colors.alert : colors.text}
                style={{ fontSize: 13 }}
              >{`${it.value}${unit}`}</AppText>
            </View>
            <View style={{ height: 7, backgroundColor: colors.mutedBg, borderRadius: 999 }}>
              <View
                {...anim('barx', Math.min(10, idx))}
                style={{
                  width: `${Math.min(100, (it.value / max) * 100)}%`,
                  height: 7,
                  borderRadius: 999,
                  backgroundColor: color,
                }}
              />
              {it.marker !== undefined ? (
                <View
                  style={{
                    position: 'absolute',
                    left: `${Math.min(100, it.marker)}%`,
                    top: -3,
                    width: 2,
                    height: 13,
                    backgroundColor: colors.navy,
                  }}
                />
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}
