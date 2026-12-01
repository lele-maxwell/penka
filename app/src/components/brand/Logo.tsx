// Penka mark: an open exercise book with a growing leaf.
import { View } from 'react-native';
import Svg, { Line, Path, Rect } from 'react-native-svg';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme';

type Props = { size?: number; onNavy?: boolean; withName?: boolean };

export function LogoMark({ size = 36, onNavy = false }: Omit<Props, 'withName'>) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" accessibilityLabel="Penka">
      <Rect x="0" y="0" width="40" height="40" rx="12" fill={onNavy ? colors.accent : colors.navy} />
      <Path
        d="M8 29c4-1.8 8-1.8 12 0c4-1.8 8-1.8 12 0V17c-4-1.8-8-1.8-12 0c-4-1.8-8-1.8-12 0z"
        stroke={colors.white}
        strokeWidth={2.2}
        fill="none"
        strokeLinejoin="round"
      />
      <Line x1="20" y1="17" x2="20" y2="29" stroke={colors.white} strokeWidth={2.2} strokeLinecap="round" />
      <Path d="M20 15.5c0-4.6 3.2-7.8 7.8-7.8c0 4.6-3.2 7.8-7.8 7.8z" fill="#E2B652" />
    </Svg>
  );
}

export function Logo({ size = 36, onNavy = false, withName = true }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <LogoMark size={size} onNavy={onNavy} />
      {withName ? (
        <AppText variant="h2" color={onNavy ? colors.white : colors.navy} style={{ fontSize: size * 0.55 }}>
          Penka
        </AppText>
      ) : null}
    </View>
  );
}
