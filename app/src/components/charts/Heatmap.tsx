// Classes × séquences grid coloured by success rate (navy shades, ochre under 30 %).
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors, ds } from '@/theme';

const heatBg = (v: number | null) =>
  v === null
    ? '#F1F3F7'
    : v >= 60
      ? '#172440'
      : v >= 50
        ? '#2E4A7D'
        : v >= 40
          ? '#5F7BB0'
          : v >= 30
            ? '#B5C3DE'
            : '#EBD3A0';
const heatFg = (v: number | null) => (v === null ? colors.total : v >= 40 ? colors.white : colors.text);

const SCALE: [string, number | null][] = [
  ['< 20', 10],
  ['20–29', 25],
  ['30–39', 35],
  ['40–49', 45],
  ['50–59', 55],
  ['≥ 60', 65],
  ['Non saisi', null],
];

type Row = { key: string; label: string; sub?: string };
type Props = {
  rows: Row[];
  cols: string[];
  get: (row: string, col: number) => number | null;
  onPressRow?: (k: string) => void;
};

export function Heatmap({ rows, cols, get, onPressRow }: Props) {
  const { isPhone: narrow } = useBreakpoint();
  const lab = narrow ? { width: 100 } : { flex: 1.6 };
  return (
    <View>
      <View style={{ flexDirection: 'row', marginBottom: 8 }}>
        <View style={lab} />
        {cols.map((c) => (
          <AppText key={c} variant="label" align="center" style={{ flex: 1, fontSize: 11.5 }}>
            {narrow ? c.replace('Séq. ', 'S') : c}
          </AppText>
        ))}
      </View>
      {rows.map((r, ri) => (
        <Pressable
          key={r.key}
          {...ds({ row: '1' })}
          disabled={!onPressRow}
          onPress={() => onPressRow?.(r.key)}
          style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 2, borderRadius: 8 }}
        >
          <View style={[lab, { paddingRight: 6, paddingLeft: 2 }]}>
            <AppText
              weight="semibold"
              color={colors.text}
              style={{ fontSize: narrow ? 12.5 : 13 }}
              numberOfLines={1}
            >
              {r.label}
            </AppText>
            {r.sub ? (
              <AppText variant="small" style={{ fontSize: 11 }} numberOfLines={1}>
                {r.sub}
              </AppText>
            ) : null}
          </View>
          {cols.map((_, ci) => {
            const v = get(r.key, ci);
            return (
              <View
                key={ci}
                {...anim('fade', Math.min(10, Math.floor(ri / 2) + ci))}
                style={{
                  flex: 1,
                  marginHorizontal: narrow ? 1.5 : 2,
                  height: 32,
                  borderRadius: 6,
                  backgroundColor: heatBg(v),
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AppText mono weight="bold" color={heatFg(v)} style={{ fontSize: narrow ? 10.5 : 11.5 }}>
                  {v === null ? '·' : narrow ? `${v}` : `${v}%`}
                </AppText>
              </View>
            );
          })}
        </Pressable>
      ))}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 14, alignItems: 'center' }}>
        <AppText variant="label" style={{ fontSize: 11.5 }}>
          Taux de réussite
        </AppText>
        {SCALE.map(([l, v]) => (
          <View key={l} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <View
              style={{
                width: 14,
                height: 10,
                borderRadius: 3,
                backgroundColor: heatBg(v),
                borderWidth: v === null ? 1 : 0,
                borderColor: colors.border,
              }}
            />
            <AppText variant="small">{l}</AppText>
          </View>
        ))}
      </View>
    </View>
  );
}
