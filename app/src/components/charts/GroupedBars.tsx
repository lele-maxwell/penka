// Bars side by side per category (e.g. boys / girls / total for each class). Values are percentages.
import { ScrollView, View } from 'react-native';
import Svg, { G, Line, Rect, Text as SvgText } from 'react-native-svg';

import { colors, fontFamily } from '@/theme';

import { Legend } from './Legend';
import type { Series } from './types';
import { useChartWidth } from './useChartWidth';

type Props = { categories: string[]; series: Series[]; height?: number; threshold?: number; label: string };

const LEFT = 30;
const BOTTOM = 34;

export function GroupedBars({ categories, series, height = 220, threshold, label }: Props) {
  const [width, onLayout] = useChartWidth();
  const groupW = Math.max(36, series.length * 14 + 14);
  const chartW = Math.max(width, LEFT + categories.length * groupW + 8);
  const plotH = height - BOTTOM - 8;
  const step = (chartW - LEFT - 8) / Math.max(categories.length, 1);
  const barW = Math.min(18, (step - 10) / series.length);
  const y = (v: number) => 8 + plotH - (Math.max(0, Math.min(100, v)) / 100) * plotH;

  return (
    <View style={{ gap: 10 }} onLayout={onLayout} accessibilityLabel={label}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Svg width={chartW} height={height}>
          {[0, 25, 50, 75, 100].map((t) => (
            <Line key={t} x1={LEFT} x2={chartW} y1={y(t)} y2={y(t)} stroke={colors.border} strokeWidth={1} />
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
          {threshold !== undefined ? (
            <Line
              x1={LEFT}
              x2={chartW}
              y1={y(threshold)}
              y2={y(threshold)}
              stroke={colors.navy}
              strokeDasharray="4 4"
              strokeWidth={1}
            />
          ) : null}
          {categories.map((cat, i) => {
            const x0 = LEFT + i * step + (step - barW * series.length) / 2;
            return (
              <G key={cat}>
                {series.map((s, j) => {
                  const v = s.values[i];
                  if (v === null || v === undefined) return null;
                  return (
                    <Rect
                      key={s.label}
                      x={x0 + j * barW}
                      y={y(v)}
                      width={barW - 2}
                      height={y(0) - y(v)}
                      rx={3}
                      fill={s.color}
                    />
                  );
                })}
                <SvgText
                  x={LEFT + i * step + step / 2}
                  y={height - 14}
                  fontSize={10.5}
                  fill={colors.textSoft}
                  textAnchor="middle"
                  fontFamily={fontFamily.semibold}
                >
                  {cat.length > 12 ? cat.slice(0, 11) + '…' : cat}
                </SvgText>
              </G>
            );
          })}
        </Svg>
      </ScrollView>
      <Legend items={series} />
    </View>
  );
}
