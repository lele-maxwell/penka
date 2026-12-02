// "Construit sur" strip and the four feature cards.
import { View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import { FEATURES, REFERENCES } from './content';
import { Band, BigTitle, Eyebrow, Inner } from './Section';

export function ReferenceStrip() {
  const { isDesktop } = useBreakpoint();
  return (
    <View
      style={{
        borderBottomWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.background,
        paddingVertical: 26,
      }}
    >
      <Inner
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: isDesktop ? 40 : 18,
        }}
      >
        <AppText variant="label">Construit sur</AppText>
        {REFERENCES.map((t) => (
          <AppText key={t} weight="semibold" color={colors.textSoft} style={{ fontSize: 13 }}>
            {t}
          </AppText>
        ))}
      </Inner>
    </View>
  );
}

export function Features({ onLayout }: { onLayout: (y: number) => void }) {
  const { isDesktop: wide } = useBreakpoint();
  return (
    <Band onLayout={onLayout}>
      <Inner style={{ flexDirection: wide ? 'row' : 'column', gap: 40 }}>
        <View style={{ flex: wide ? 4 : undefined, gap: 12 }}>
          <Eyebrow>Fonctionnalités</Eyebrow>
          <BigTitle style={{ marginTop: 0 }}>
            Tout ce que le Conseil d’Enseignement demande, sans calcul.
          </BigTitle>
          <AppText color={colors.muted}>
            Couverture des programmes, statistiques des résultats, analyse et plan d’action : chaque rubrique
            est produite à partir de ce que l’enseignant saisit une seule fois.
          </AppText>
        </View>
        <View style={{ flex: wide ? 8 : undefined, flexDirection: 'row', flexWrap: 'wrap', gap: 18 }}>
          {FEATURES.map((f, i) => (
            <View
              key={f.title}
              {...ds({ lift: '1', a: 'up', d: String(i + 1) })}
              style={{
                flexGrow: 1,
                flexBasis: 260,
                overflow: 'hidden',
                borderRadius: wide ? 22 : 18,
                borderWidth: 1,
                borderColor: colors.border,
                backgroundColor: colors.white,
                padding: wide ? 28 : 20,
              }}
            >
              <View style={{ position: 'absolute', right: -22, top: -22, opacity: 0.06 }}>
                <Icon name={f.icon} size={130} color={colors.accent} />
              </View>
              <View
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: 'rgba(23,36,64,0.1)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name={f.icon} size={22} color={colors.accent} />
              </View>
              <AppText variant="h3" style={{ marginTop: wide ? 22 : 16, fontSize: 17 }}>
                {f.title}
              </AppText>
              <AppText color={colors.muted} style={{ marginTop: 8 }}>
                {f.text}
              </AppText>
            </View>
          ))}
        </View>
      </Inner>
    </Band>
  );
}
