// Lines across séquences. Values are percentages; null = not entered yet.
// The first series gets a soft filled area; the last point of each line carries its value.
import { View } from 'react-native';
import Svg, { Circle, Defs, G, Line, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';

import { anim, colors, fontFamily } from '@/theme';

import type { Series } from './types';
import { useChartWidth } from './useChartWidth';

type Props = {
  labels: string[];
  series: Series[];
  height?: number;
  max?: number;
  unit?: string;
  label: string;
};

export function LineChart({ labels, series, height = 220, max = 100, unit = '%', label }: Props) {
  const [w, onLayout] = useChartWidth(600);
  const padL = 34;
  const padB = 28;
  const padT = 18;
  const padR = 34;
  const iw = w - padL - padR;
  const ih = height - padB - padT;
  const x = (i: number) => padL + (labels.length === 1 ? iw / 2 : (i * iw) / (labels.length - 1));
  const y = (v: number) => padT + ih - (v / max) * ih;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);

  // Labels on the last point only, nudged apart so they never overlap.
  const ends = series
    .map((s) => {
      let li = -1;
      s.values.forEach((v, i) => {
        if (v !== null) li = i;
      });
      return li < 0
        ? null
        : { name: s.label, v: s.values[li] as number, x: x(li), y: y(s.values[li] as number) };
    })
    .filter((e): e is { name: string; v: number; x: number; y: number } => !!e)
    .sort((p, q) => p.y - q.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 13) ends[i].y = ends[i - 1].y + 13;

  return (
    <View onLayout={onLayout} accessibilityLabel={label} style={{ width: '100%' }}>
      <Svg width={w} height={height}>
        <Defs>
          {series.map((s, i) => (
            <LinearGradient key={i} id={`lg${i}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={s.color} stopOpacity={0.16} />
              <Stop offset="1" stopColor={s.color} stopOpacity={0} />
            </LinearGradient>
          ))}
        </Defs>
        {ticks.map((t) => (
          <G key={t}>
            <Line x1={padL} x2={w - padR} y1={y(t)} y2={y(t)} stroke={t === 0 ? '#CBD4E1' : '#EEF2F7'} />
            <SvgText
              fontFamily={fontFamily.medium}
              x={padL - 8}
              y={y(t) + 4}
              fontSize={10}
              fill={colors.muted}
              textAnchor="end"
            >
              {`${Math.round(t)}`}
            </SvgText>
          </G>
        ))}
        {labels.map((l, i) => (
          <SvgText
            key={l}
            fontFamily={fontFamily.medium}
            x={x(i)}
            y={height - 8}
            fontSize={11}
            fill={colors.textSoft}
            textAnchor="middle"
          >
            {l}
          </SvgText>
        ))}
      </Svg>
      <View {...anim('reveal')} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Svg width={w} height={height}>
          {series.map((s, si) => {
            const pts = s.values
              .map((v, i) => (v === null ? null : [x(i), y(v)]))
              .filter((p): p is number[] => !!p);
            const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
            const area =
              pts.length > 1 ? `${d} L${pts[pts.length - 1][0]},${y(0)} L${pts[0][0]},${y(0)} Z` : '';
            return (
              <G key={s.label}>
                {si === 0 && area ? <Path d={area} fill={`url(#lg${si})`} /> : null}
                {pts.length > 1 ? (
                  <Path
                    d={d}
                    stroke={s.color}
                    strokeWidth={2.5}
                    fill="none"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                ) : null}
                {pts.map((p, i) => (
                  <Circle
                    key={i}
                    cx={p[0]}
                    cy={p[1]}
                    r={4.5}
                    fill={colors.white}
                    stroke={s.color}
                    strokeWidth={2.5}
                  />
                ))}
              </G>
            );
          })}
          {ends.map((l) => (
            <SvgText
              key={l.name}
              fontFamily={fontFamily.bold}
              x={l.x + 10}
              y={l.y + 4}
              fontSize={11}
              fill={colors.textSoft}
              textAnchor="start"
            >
              {`${l.v}${unit}`}
            </SvgText>
          ))}
        </Svg>
      </View>
    </View>
  );
}
