// A ring showing one percentage, with a label and a small line under it.
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { AppText } from '@/components/ui/AppText';
import { anim, colors } from '@/theme';

type Props = { value: number; size?: number; color?: string; label?: string; sub?: string };

export function Donut({ value, size = 120, color = colors.accent, label, sub }: Props) {
  const r = size / 2 - 9;
  const c = size / 2;
  const v = Math.max(0, Math.min(100, value));
  const angle = (Math.min(99.99, v) / 100) * 2 * Math.PI;
  const x = c + r * Math.sin(angle);
  const y = c - r * Math.cos(angle);
  const large = angle > Math.PI ? 1 : 0;
  return (
    <View style={{ alignItems: 'center' }} accessibilityLabel={`${label ?? ''} ${value} %`}>
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle cx={c} cy={c} r={r} stroke={colors.mutedBg} strokeWidth={10} fill="none" />
        </Svg>
        <View {...anim('spin')} style={{ position: 'absolute', top: 0, left: 0 }}>
          <Svg width={size} height={size}>
            {v > 0 ? (
              <Path
                d={`M${c},${c - r} A${r},${r} 0 ${large} 1 ${x},${y}`}
                stroke={color}
                strokeWidth={10}
                fill="none"
                strokeLinecap="round"
              />
            ) : null}
          </Svg>
        </View>
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AppText
            mono
            weight="bold"
            color={colors.text}
            style={{ fontSize: size / 5.2 }}
          >{`${value}%`}</AppText>
        </View>
      </View>
      {label ? (
        <AppText variant="h3" align="center" style={{ fontSize: 13, marginTop: 8 }}>
          {label}
        </AppText>
      ) : null}
      {sub ? (
        <AppText mono color={colors.muted} align="center" style={{ fontSize: 11, marginTop: 1 }}>
          {sub}
        </AppText>
      ) : null}
    </View>
  );
}
