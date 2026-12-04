import { View } from 'react-native';

import { anim, colors } from '@/theme';

type Props = { value: number; marker?: number; color?: string; height?: number };

// value and marker are percentages (0 to 100). The marker shows where the class should be.
// The fill is always navy: status is said in words next to the bar, not by its colour.
export function ProgressBar({ value, marker, height = 8 }: Props) {
  const color = colors.navy;
  const v = Math.max(0, Math.min(100, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(v) }}
      style={{ height, borderRadius: 999, backgroundColor: colors.mutedBg }}
    >
      <View {...anim('barx')} style={{ width: `${v}%`, height, borderRadius: 999, backgroundColor: color }} />
      {marker !== undefined ? (
        <View
          style={{
            position: 'absolute',
            left: `${Math.max(0, Math.min(100, marker))}%`,
            top: -4,
            width: 3,
            marginLeft: -1,
            height: height + 8,
            borderRadius: 2,
            backgroundColor: colors.navy,
            borderWidth: 1,
            borderColor: colors.white,
          }}
        />
      ) : null}
    </View>
  );
}
