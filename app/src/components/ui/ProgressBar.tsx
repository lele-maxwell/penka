import { View } from 'react-native';

import { colors } from '@/theme';

type Props = { value: number; marker?: number; color?: string; height?: number };

// value and marker are percentages (0 to 100). The marker shows where the class should be.
export function ProgressBar({ value, marker, color = colors.accent, height = 8 }: Props) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(v) }}
      style={{ height, borderRadius: height, backgroundColor: colors.mutedBg }}
    >
      <View style={{ width: `${v}%`, height, borderRadius: height, backgroundColor: color }} />
      {marker !== undefined ? (
        <View
          style={{
            position: 'absolute',
            left: `${Math.max(0, Math.min(100, marker))}%`,
            top: -3,
            width: 2,
            height: height + 6,
            backgroundColor: colors.navy,
          }}
        />
      ) : null}
    </View>
  );
}
