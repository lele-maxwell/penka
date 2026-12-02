// Navy left half of the sign-in page on computers, with a zig-zag edge biting into the white form.
// On phones: a short navy band above the form instead.
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Logo } from '@/components/brand/Logo';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { anim, colors, ds } from '@/theme';

const ZW = 22;
const ZT = 44;
const ZH = 2400;
const ZIGZAG = (() => {
  let d = `M${ZW} 0 L0 0`;
  for (let y = 0, i = 0; y < ZH; y += ZT / 2, i++) d += ` L${i % 2 ? 0 : ZW} ${y + ZT / 2}`;
  return d + ` L${ZW} ${ZH} Z`;
})();
const HZW = 1600;
const HZT = 28;
const HZH = 12;
const HZIGZAG = (() => {
  let d = `M0 ${HZH}`;
  for (let x = 0, i = 0; x <= HZW; x += HZT / 2, i++) d += ` L${x} ${i % 2 ? HZH : 0}`;
  return d + ` L${HZW} ${HZH} Z`;
})();

const FACTS = [
  ['Séquences', '6 par an'],
  ['Données d’élèves', 'Aucune'],
  ['Départements', 'Séparés'],
];

export function LoginPanel() {
  const router = useRouter();
  return (
    <View
      {...ds({ inkBg: '1' })}
      style={{
        flex: 1.05,
        backgroundColor: colors.navy,
        padding: 48,
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: -1,
          width: ZW,
          overflow: 'hidden',
          zIndex: 5,
        }}
      >
        <Svg width={ZW} height={ZH}>
          <Path d={ZIGZAG} fill={colors.white} />
        </Svg>
      </View>
      <View
        {...ds({ glow: '1', a: 'blob' })}
        style={{
          position: 'absolute',
          right: -140,
          top: 80,
          width: 420,
          height: 420,
          borderRadius: 210,
          backgroundColor: 'rgba(157,176,214,0.10)',
        }}
      />
      <Pressable
        accessibilityRole="link"
        accessibilityLabel="Accueil"
        onPress={() => router.replace('/')}
        style={{ alignSelf: 'flex-start' }}
      >
        <Logo size={38} onNavy />
      </Pressable>
      <View {...anim('up', 2)}>
        <AppText weight="bold" color={colors.sky} style={{ fontSize: 13 }}>
          Espace sécurisé
        </AppText>
        <AppText
          weight="extrabold"
          color={colors.white}
          style={{ fontSize: 38, lineHeight: 46, letterSpacing: -1, marginTop: 14 }}
        >
          Moins de tableaux à remplir.
        </AppText>
        <AppText
          weight="extrabold"
          color={colors.white}
          style={{ fontSize: 38, lineHeight: 50, letterSpacing: -1 }}
        >
          {'Plus de temps pour '}
          <AppText weight="extrabold" color={colors.sky} style={{ fontSize: 46 }}>
            enseigner
          </AppText>
          .
        </AppText>
        <AppText
          color="rgba(255,255,255,0.72)"
          style={{ fontSize: 15.5, lineHeight: 25, marginTop: 18, maxWidth: 440 }}
        >
          Un seul compte, même si vous enseignez dans plusieurs départements. Votre rôle dans chaque
          département détermine ce que vous voyez.
        </AppText>
      </View>
      <View {...anim('up', 4)} style={{ flexDirection: 'row', gap: 12 }}>
        {FACTS.map(([l, v]) => (
          <View
            key={l}
            style={{
              flex: 1,
              borderRadius: 16,
              padding: 14,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.14)',
              backgroundColor: 'rgba(255,255,255,0.06)',
            }}
          >
            <AppText variant="label" color="rgba(255,255,255,0.6)">
              {l}
            </AppText>
            <AppText
              mono
              weight="bold"
              color={colors.white}
              style={{ fontSize: 20, lineHeight: 26, marginTop: 4 }}
            >
              {v}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

export function LoginBand() {
  const router = useRouter();
  return (
    <View
      {...ds({ inkBg: '1' })}
      style={{
        backgroundColor: colors.navy,
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 34,
        overflow: 'hidden',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable accessibilityRole="link" accessibilityLabel="Accueil" onPress={() => router.replace('/')}>
          <Logo size={34} onNavy />
        </Pressable>
        <Pressable
          accessibilityRole="link"
          onPress={() => router.replace('/')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingHorizontal: 12,
            height: 36,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.18)',
          }}
        >
          <Icon name="arrowLeft" size={14} color={colors.white} />
          <AppText weight="semibold" color={colors.white} style={{ fontSize: 12.5 }}>
            Accueil
          </AppText>
        </Pressable>
      </View>
      <AppText weight="bold" color={colors.sky} style={{ fontSize: 12.5, marginTop: 26 }}>
        Espace sécurisé
      </AppText>
      <AppText
        weight="extrabold"
        color={colors.white}
        style={{ fontSize: 24, lineHeight: 30, letterSpacing: -0.6, marginTop: 8 }}
      >
        Moins de tableaux à remplir. Plus de temps pour enseigner.
      </AppText>
      <View
        pointerEvents="none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: HZH, overflow: 'hidden' }}
      >
        <Svg width={HZW} height={HZH}>
          <Path d={HZIGZAG} fill={colors.white} />
        </Svg>
      </View>
    </View>
  );
}
