// Lines across séquences (or any labels). Values are percentages; null = not entered yet.
import { View } from 'react-native';
import Svg, { G, Circle, Line, Polyline, Text as SvgText } from 'react-native-svg';

import { colors, fontFamily } from '@/theme';

import { Legend } from './Legend';
import type { Series } from './types';
import { useChartWidth } from './useChartWidth';

type Props = { labels: string[]; series: Series[]; height?: number; label: string };

const LEFT = 30;
const PAD = 16;

export function LineChart({ labels, series, height = 200, label }: Props) {
  const [width, onLayout] = useChartWidth();
  const plotH = height - 40;
  const step = (width - LEFT - PAD * 2) / Math.max(labels.length - 1, 1);
  const x = (i: number) => LEFT + PAD + i * step;
  const y = (v: number) => 10 + plotH - (Math.max(0, Math.min(100, v)) / 100) * plotH;

  return (
    <View style={{ gap: 10 }} onLayout={onLayout} accessibilityLabel={label}>
      <Svg width={width} height={height}>
        {[0, 25, 50, 75, 100].map((t) => (
          <Line key={t} x1={LEFT} x2={width} y1={y(t)} y2={y(t)} stroke={colors.border} strokeWidth={1} />
        ))}
        {[0, 50, 100].map((t) => (
          <SvgText
            key={t}
            x={LEFT - 6}
            y={y(t) + 4}
            fontSize={10}
            fill={colors.muted}
            textAnchor="end"
            fontFamily={fontFamily.medium}
          >
            {`${t}`}
          </SvgText>
        ))}
        {labels.map((l, i) => (
          <SvgText
            key={l}
            x={x(i)}
            y={height - 8}
            fontSize={10.5}
            fill={colors.textSoft}
            textAnchor="middle"
            fontFamily={fontFamily.semibold}
          >
            {l}
          </SvgText>
        ))}
        {series.map((s) => {
          const pts = s.values.map((v, i) => (v === null ? null : `${x(i)},${y(v)}`)).filter(Boolean);
          return (
            <G key={s.label}>
              {pts.length > 1 ? (
                <Polyline
                  points={pts.join(' ')}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
              ) : null}
              {s.values.map((v, i) =>
                v === null ? null : (
                  <Circle
                    key={i}
                    cx={x(i)}
                    cy={y(v)}
                    r={4}
                    fill={colors.white}
                    stroke={s.color}
                    strokeWidth={2.5}
                  />
                ),
              )}
            </G>
          );
        })}
      </Svg>
      <Legend items={series} />
    </View>
  );
}
