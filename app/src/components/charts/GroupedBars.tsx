// Bars side by side per category (boys / girls / total for each class). Values are percentages; null = not entered.
// Bars are plain Views so the web build can grow them from the baseline; hover (or tap) shows the value.
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors, ds } from '@/theme';

import type { Series } from './types';

type Props = {
  categories: string[];
  series: Series[];
  height?: number;
  max?: number;
  unit?: string;
  /** Dashed red line, e.g. { value: 30, label: 'Seuil 30 %' }. A number gives the default label. */
  threshold?: number | { value: number; label: string };
  label: string;
};

const TICKS = [0, 25, 50, 75, 100];

export function GroupedBars({
  categories,
  series,
  height = 240,
  max = 100,
  unit = '%',
  threshold,
  label,
}: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const { isPhone: narrow } = useBreakpoint();
  const plotH = height - 30;
  const barW = narrow ? (series.length >= 3 ? 7 : 10) : series.length >= 3 ? 12 : 16;
  const th = typeof threshold === 'number' ? { value: threshold, label: `Seuil ${threshold} %` } : threshold;
  return (
    <View accessibilityLabel={label} style={{ height, flexDirection: 'row' }}>
      <View style={{ width: 30, height: plotH, justifyContent: 'space-between' }}>
        {[...TICKS].reverse().map((t) => (
          <AppText
            key={t}
            mono
            color={colors.muted}
            style={{ fontSize: 10, lineHeight: 12, textAlign: 'right', paddingRight: 6, marginTop: -6 }}
          >
            {Math.round((t * max) / 100)}
          </AppText>
        ))}
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={{ height: plotH }}>
          {TICKS.map((t) => (
            <View
              key={t}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: `${t}%`,
                height: 1,
                backgroundColor: t === 0 ? '#CBD4E1' : '#EEF2F7',
              }}
            />
          ))}
          {th ? (
            <View
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: `${(th.value / max) * 100}%`,
                borderTopWidth: 1.5,
                borderStyle: 'dashed',
                borderColor: colors.red,
                zIndex: 3,
              }}
            >
              <View
                style={{
                  position: 'absolute',
                  right: 0,
                  top: -11,
                  backgroundColor: colors.white,
                  borderWidth: 1,
                  borderColor: '#E9C9C4',
                  borderRadius: 5,
                  paddingHorizontal: 5,
                  paddingVertical: 1,
                }}
              >
                <AppText weight="bold" color={colors.red} style={{ fontSize: 10, lineHeight: 13 }}>
                  {th.label}
                </AppText>
              </View>
            </View>
          ) : null}
          <View style={{ flexDirection: 'row', height: '100%', alignItems: 'flex-end' }}>
            {categories.map((cat, ci) => (
              <View
                key={cat + ci}
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: '100%',
                  flexDirection: 'row',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: narrow ? 2 : 3,
                }}
              >
                {series.map((s, si) => {
                  const v = s.values[ci];
                  const key = `${ci}-${si}`;
                  if (v === null || v === undefined) {
                    return (
                      <View key={si} style={{ width: barW, height: '100%', justifyContent: 'flex-end' }}>
                        <View style={{ height: 2, backgroundColor: colors.border }} />
                      </View>
                    );
                  }
                  return (
                    <Pressable
                      key={si}
                      accessibilityLabel={`${cat}, ${s.label} : ${v}${unit}`}
                      onHoverIn={() => setHover(key)}
                      onHoverOut={() => setHover(null)}
                      onPress={() => setHover(hover === key ? null : key)}
                      style={{ width: barW, height: `${Math.max(0.8, (v / max) * 100)}%` }}
                    >
                      <View
                        {...ds({ a: 'bar', d: String(Math.min(10, ci + 1)), barHover: '1' })}
                        style={{
                          flex: 1,
                          backgroundColor: s.color,
                          borderTopLeftRadius: 4,
                          borderTopRightRadius: 4,
                          opacity: hover && hover !== key ? 0.45 : 1,
                        }}
                      />
                      {hover === key ? (
                        <View
                          {...anim('pop')}
                          style={{
                            position: 'absolute',
                            bottom: '100%',
                            left: -60,
                            width: barW + 120,
                            alignItems: 'center',
                            marginBottom: 6,
                            zIndex: 10,
                          }}
                        >
                          <View
                            style={{
                              backgroundColor: colors.navy,
                              borderRadius: 8,
                              paddingHorizontal: 9,
                              paddingVertical: 6,
                            }}
                          >
                            <AppText
                              weight="semibold"
                              color="#9FB3D1"
                              style={{ fontSize: 10, lineHeight: 13 }}
                            >{`${cat} · ${s.label}`}</AppText>
                            <AppText
                              mono
                              weight="bold"
                              color={colors.white}
                              style={{ fontSize: 13, lineHeight: 17 }}
                            >{`${v}${unit}`}</AppText>
                          </View>
                        </View>
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          {categories.map((cat, ci) => (
            <AppText
              key={cat + ci}
              numberOfLines={1}
              weight="medium"
              color={colors.textSoft}
              style={{ flex: 1, minWidth: 0, textAlign: 'center', fontSize: narrow ? 9.5 : 11 }}
            >
              {cat}
            </AppText>
          ))}
        </View>
      </View>
    </View>
  );
}
