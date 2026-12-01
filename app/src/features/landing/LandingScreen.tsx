// Welcome page ("/"): what Penka does and how to start. Plain navy band, no background texture.
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors } from '@/theme';

import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { LandingHeader } from './components/LandingHeader';
import { Steps } from './components/Steps';

export function LandingScreen() {
  const { isPhone } = useBreakpoint();
  const pad = isPhone ? 16 : 40;
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.navy }}>
      <ScrollView style={{ backgroundColor: colors.white }}>
        <View
          style={{
            backgroundColor: colors.navy,
            padding: pad,
            paddingBottom: isPhone ? 40 : 72,
            gap: isPhone ? 36 : 64,
          }}
        >
          <Inner>
            <LandingHeader />
          </Inner>
          <Inner>
            <Hero />
          </Inner>
        </View>
        <View style={{ padding: pad, gap: 48, paddingVertical: 48 }}>
          <Inner>
            <Steps />
          </Inner>
          <Inner>
            <Highlights />
          </Inner>
        </View>
        <View style={{ borderTopWidth: 1, borderColor: colors.border, padding: pad }}>
          <Inner>
            <AppText variant="small">
              Penka · Suivi pédagogique pour les départements des lycées et collèges
            </AppText>
          </Inner>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Inner({ children }: { children: React.ReactNode }) {
  return <View style={{ width: '100%', maxWidth: 1120, alignSelf: 'center' }}>{children}</View>;
}
