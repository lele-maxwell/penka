// Penka mark: an open exercise book with a growing leaf, on a navy gradient square.
// `onNavy` is the lighter square used on navy backgrounds.
import { View } from 'react-native';
import Svg, { Defs, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme';

type Props = { size?: number; onNavy?: boolean; withName?: boolean; tagline?: boolean };

export function LogoMark({ size = 36, onNavy = false }: { size?: number; onNavy?: boolean }) {
  const id = onNavy ? 'pkl' : 'pkd';
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" accessibilityLabel="Penka">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={onNavy ? '#3A5FA8' : '#2E4470'} />
          <Stop offset="1" stopColor={onNavy ? '#24396A' : colors.navy} />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="40" height="40" rx="13" fill={`url(#${id})`} />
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

export function Logo({ size = 34, onNavy = false, withName = true, tagline = true }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <LogoMark size={size} onNavy={onNavy} />
      {withName ? (
        <View>
          <AppText
            weight="extrabold"
            color={onNavy ? colors.white : colors.navy}
            style={{
              fontSize: Math.round(size * 0.53),
              lineHeight: Math.round(size * 0.66),
              letterSpacing: -0.4,
            }}
          >
            Penka
          </AppText>
          {tagline ? (
            <AppText
              color={onNavy ? 'rgba(255,255,255,0.6)' : colors.muted}
              style={{ fontSize: 10.5, lineHeight: 13, marginTop: -1 }}
            >
              Suivi pédagogique
            </AppText>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}
