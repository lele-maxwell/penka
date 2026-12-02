// Guarantees list, closing call to action, and footer.
import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { isMockApi } from '@/api';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import { GUARANTEES } from './content';
import { Band, BigTitle, Eyebrow, Inner } from './Section';

export function Guarantees({ onLayout }: { onLayout: (y: number) => void }) {
  const { isDesktop: wide } = useBreakpoint();
  return (
    <Band onLayout={onLayout}>
      <Inner>
        <Eyebrow>Garanties</Eyebrow>
        <BigTitle style={{ maxWidth: 700 }}>Des chiffres fiables, des données protégées</BigTitle>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 34 }}>
          {GUARANTEES.map((g, i) => (
            <View
              key={g.title}
              {...ds({ row: '1', a: 'up', d: String(i + 1) })}
              style={{
                flexGrow: 1,
                flexBasis: 260,
                flexDirection: 'row',
                gap: 14,
                padding: wide ? 16 : 4,
                paddingVertical: wide ? 16 : 10,
                borderRadius: 12,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: colors.light,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name={g.icon} size={18} color={colors.navy} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="h3">{g.title}</AppText>
                <AppText color={colors.muted} style={{ marginTop: 3, fontSize: 13.5, lineHeight: 21 }}>
                  {g.text}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      </Inner>
    </Band>
  );
}

export function ClosingCta() {
  const router = useRouter();
  const { isDesktop: wide } = useBreakpoint();
  return (
    <Inner style={{ paddingVertical: wide ? 72 : 44 }}>
      <View
        {...ds({ inkBg: '1' })}
        style={{
          backgroundColor: colors.navy,
          borderRadius: 28,
          padding: wide ? 48 : 26,
          overflow: 'hidden',
          flexDirection: wide ? 'row' : 'column',
          alignItems: wide ? 'center' : 'flex-start',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <View style={{ flexShrink: 1 }}>
          <AppText
            weight="bold"
            color={colors.white}
            style={{ fontSize: wide ? 30 : 24, lineHeight: wide ? 36 : 30, letterSpacing: -0.6 }}
          >
            Préparez le prochain conseil avec Penka.
          </AppText>
          <AppText color="rgba(255,255,255,0.7)" style={{ fontSize: 15, marginTop: 8 }}>
            Créez votre département et invitez vos enseignants en quelques minutes.
          </AppText>
        </View>
        <Button
          label="Créer mon département"
          kind="white"
          big
          icon="arrowRight"
          full={!wide}
          style={wide ? undefined : { width: '100%' }}
          onPress={() => router.push('/inscription')}
        />
      </View>
    </Inner>
  );
}

export function Footer() {
  return (
    <View
      style={{
        borderTopWidth: 1,
        borderColor: colors.border,
        paddingVertical: 26,
        backgroundColor: colors.background,
      }}
    >
      <Inner style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
        <AppText variant="small">© 2026 Penka · Suivi pédagogique pour les départements</AppText>
        {isMockApi ? <AppText variant="small">Démonstration · données fictives</AppText> : null}
      </Inner>
    </View>
  );
}
