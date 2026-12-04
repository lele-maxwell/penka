// Navy band of times, the three steps to start, and the three gestures of the method.
import { View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors, ds } from '@/theme';

import { BAND, METHOD, STEPS } from './content';
import { Band, BigTitle, Eyebrow, Inner } from './Section';

export function TimesBand() {
  const { isDesktop: wide } = useBreakpoint();
  return (
    <View {...ds({ inkBg: '1' })} style={{ backgroundColor: colors.navy }}>
      <Inner
        style={{
          paddingVertical: wide ? 64 : 44,
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: wide ? 32 : 24,
        }}
      >
        {BAND.map(([v, l]) => (
          <View key={l} style={{ flexGrow: 1, flexBasis: 220 }}>
            <AppText
              mono
              weight="extrabold"
              color={colors.white}
              style={{ fontSize: wide ? 48 : 36, lineHeight: wide ? 56 : 44 }}
            >
              {v}
            </AppText>
            <AppText color="rgba(255,255,255,0.7)" style={{ fontSize: 15, marginTop: 4 }}>
              {l}
            </AppText>
          </View>
        ))}
      </Inner>
    </View>
  );
}

export function Steps() {
  return (
    <Band>
      <Inner>
        <Eyebrow>Démarrer</Eyebrow>
        <BigTitle>Votre département prêt en trois étapes</BigTitle>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginTop: 30 }}>
          {STEPS.map((s, i) => (
            <View
              key={s.title}
              {...anim('up', i + 1)}
              style={{
                flexGrow: 1,
                flexBasis: 260,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: 18,
                padding: 20,
                backgroundColor: colors.white,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 11,
                    backgroundColor: colors.light,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name={s.icon} size={18} color={colors.navy} />
                </View>
                <AppText
                  mono
                  weight="extrabold"
                  color={colors.border}
                  style={{ fontSize: 26, lineHeight: 30 }}
                >
                  {`0${i + 1}`}
                </AppText>
              </View>
              <AppText variant="h3" style={{ fontSize: 16, marginTop: 14 }}>
                {s.title}
              </AppText>
              <AppText color={colors.muted} style={{ marginTop: 6 }}>
                {s.text}
              </AppText>
            </View>
          ))}
        </View>
        <AppText variant="small" style={{ marginTop: 18 }}>
          Un enseignant peut appartenir à plusieurs départements, dans le même établissement ou dans un autre.
        </AppText>
      </Inner>
    </Band>
  );
}

export function Method({ onLayout }: { onLayout: (y: number) => void }) {
  return (
    <Band grey onLayout={onLayout}>
      <Inner>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
            paddingBottom: 30,
            borderBottomWidth: 1,
            borderColor: colors.border,
          }}
        >
          <View style={{ flexShrink: 1, maxWidth: '100%' }}>
            <Eyebrow>Méthode</Eyebrow>
            <BigTitle>Trois gestes, un rapport complet</BigTitle>
          </View>
          <AppText color={colors.muted} style={{ maxWidth: 420 }}>
            Les taux, les synthèses par niveau et les tableaux du conseil sont calculés. L’enseignant ne
            saisit jamais un total.
          </AppText>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20, marginTop: 34 }}>
          {METHOD.map((m, i) => (
            <View
              key={m.title}
              {...anim('up', i + 1)}
              style={{ flexGrow: 1, flexBasis: 280, flexDirection: 'row', gap: 16 }}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: colors.navy,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AppText mono weight="extrabold" color={colors.white} style={{ fontSize: 18 }}>
                  {i + 1}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Icon name={m.icon} size={15} color={colors.muted} />
                  <AppText variant="h3" style={{ fontSize: 16 }}>
                    {m.title}
                  </AppText>
                </View>
                <AppText color={colors.muted} style={{ marginTop: 6 }}>
                  {m.text}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      </Inner>
    </Band>
  );
}
