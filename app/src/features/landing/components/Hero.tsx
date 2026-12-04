// Top of the home page: badge, big title, text, two buttons, three key numbers,
// and a picture of the teacher dashboard in a browser frame.
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText, Button } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors, ds, shadows } from '@/theme';

import { Inner } from './Section';

// Picture of the teacher dashboard with the invented demo data (see assets/README.md).
const HERO = require('../../../../assets/hero-dashboard.webp');
const HERO_RATIO = 1840 / 781;

export function Hero() {
  const router = useRouter();
  const { isDesktop: wide } = useBreakpoint();
  const big = { fontSize: wide ? 44 : 34, letterSpacing: wide ? -1.4 : -1 };
  return (
    <View
      style={{
        overflow: 'hidden',
        borderBottomWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.white,
      }}
    >
      <Inner
        max={1360}
        style={{
          flexDirection: wide ? 'row' : 'column',
          alignItems: 'center',
          gap: wide ? 40 : 48,
          paddingTop: wide ? 84 : 44,
          paddingBottom: wide ? 96 : 52,
        }}
      >
        <View style={{ flex: wide ? 3.6 : undefined, width: '100%' }}>
          <View
            {...anim('up', 1)}
            style={[
              {
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                alignSelf: 'flex-start',
                backgroundColor: colors.white,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: 999,
                paddingLeft: 6,
                paddingRight: 12,
                paddingVertical: 5,
              },
              shadows.card,
            ]}
          >
            <View
              style={{
                backgroundColor: colors.accent,
                borderRadius: 999,
                paddingHorizontal: 8,
                paddingVertical: 2,
              }}
            >
              <AppText weight="extrabold" color={colors.white} style={{ fontSize: 11 }}>
                Nouveau
              </AppText>
            </View>
            <AppText weight="bold" color={colors.accent} style={{ fontSize: 12, flexShrink: 1 }}>
              Toutes matières · Tous établissements · 2026-2027
            </AppText>
          </View>
          <View {...anim('up', 2)}>
            <AppText
              weight="extrabold"
              accessibilityRole="header"
              color={colors.text}
              style={[big, { marginTop: 22, lineHeight: wide ? 52 : 40 }]}
            >
              Le suivi pédagogique de votre département,
            </AppText>
            <AppText weight="extrabold" color={colors.text} style={[big, { lineHeight: wide ? 56 : 44 }]}>
              {'sans '}
              <AppText weight="extrabold" color={colors.accent} style={{ fontSize: wide ? 54 : 42 }}>
                paperasse
              </AppText>
              .
            </AppText>
          </View>
          <AppText
            {...anim('up', 3)}
            color={colors.muted}
            style={{ fontSize: 17, lineHeight: 28, marginTop: 20, maxWidth: 580 }}
          >
            Chef de département, créez votre département et invitez vos enseignants. Penka suit la progression
            de chaque classe face au programme national, calcule les statistiques de chaque séquence et
            prépare le rapport du Conseil d’Enseignement.
          </AppText>
          <View {...anim('up', 4)} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 30 }}>
            <Button
              label="Créer mon département"
              big
              icon="arrowRight"
              full={!wide}
              style={wide ? undefined : { width: '100%' }}
              onPress={() => router.push('/inscription')}
            />
            <Button
              label="Se connecter"
              big
              kind="outline"
              icon="lock"
              full={!wide}
              style={wide ? undefined : { width: '100%' }}
              onPress={() => router.push('/connexion')}
            />
          </View>
          <View
            {...anim('up', 5)}
            style={{
              flexDirection: 'row',
              gap: wide ? 44 : 24,
              marginTop: 42,
              paddingTop: 26,
              borderTopWidth: 1,
              borderColor: colors.border,
              maxWidth: 520,
            }}
          >
            {[
              ['Toutes', 'les matières'],
              ['6', 'séquences par an'],
              ['0', 'total calculé à la main'],
            ].map(([v, l]) => (
              <View key={l} style={{ flex: wide ? undefined : 1 }}>
                <AppText
                  mono
                  weight="extrabold"
                  color={colors.navy}
                  style={{ fontSize: wide ? 30 : 26, lineHeight: wide ? 36 : 32 }}
                >
                  {v}
                </AppText>
                <AppText variant="small" style={{ marginTop: 2 }}>
                  {l}
                </AppText>
              </View>
            ))}
          </View>
        </View>
        <Preview wide={wide} />
      </Inner>
    </View>
  );
}

function Preview({ wide }: { wide: boolean }) {
  // The picture is sized from the frame's measured width (the web ignores aspectRatio on images).
  const [w, setW] = useState(0);
  return (
    <View
      {...anim('panel')}
      style={{ flex: wide ? 6.4 : undefined, width: '100%', maxWidth: wide ? 900 : 640 }}
    >
      <View
        style={[
          {
            backgroundColor: colors.white,
            borderRadius: wide ? 18 : 14,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: 'hidden',
          },
          shadows.raised,
        ]}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderBottomWidth: 1,
            borderColor: colors.border,
            backgroundColor: '#F6F7FA',
          }}
        >
          {['#FF5F57', '#FEBC2E', '#28C840'].map((k) => (
            <View key={k} style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: k }} />
          ))}
          <View
            style={{
              flex: 1,
              marginLeft: 8,
              height: 22,
              borderRadius: 7,
              backgroundColor: colors.white,
              borderWidth: 1,
              borderColor: colors.border,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              paddingHorizontal: 9,
            }}
          >
            <Icon name="lock" size={11} color={colors.muted} />
            <AppText numberOfLines={1} color={colors.muted} style={{ fontSize: 11 }}>
              penka.app · Tableau de bord enseignant
            </AppText>
          </View>
        </View>
        <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ width: '100%' }} />
        <Image
          source={HERO}
          accessibilityLabel="Tableau de bord d’une enseignante dans Penka"
          resizeMode="cover"
          style={{ width: '100%', height: w ? w / HERO_RATIO : undefined, aspectRatio: HERO_RATIO }}
        />
      </View>
      <View
        {...ds({ a: 'float' })}
        style={[
          wide
            ? { position: 'absolute', left: -30, bottom: -34 }
            : { marginTop: 14, alignSelf: 'flex-start' },
          {
            backgroundColor: colors.white,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            paddingHorizontal: 14,
            paddingVertical: 10,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          },
          shadows.raised,
        ]}
      >
        <View
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            backgroundColor: colors.light,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="wifi" size={16} color={colors.green} />
        </View>
        <View>
          <AppText weight="bold" color={colors.text} style={{ fontSize: 12 }}>
            Fonctionne hors connexion
          </AppText>
          <AppText color={colors.muted} style={{ fontSize: 11 }}>
            Envoi automatique au retour du réseau
          </AppText>
        </View>
      </View>
    </View>
  );
}
