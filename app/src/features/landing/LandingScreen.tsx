// Welcome page ("/"): the prototype's home page. White background, no texture.
import { useRef, useState, type ComponentRef } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/theme';

import { Features, ReferenceStrip } from './components/Features';
import { ClosingCta, Footer, Guarantees } from './components/Guarantees';
import { Hero } from './components/Hero';
import { LandingHeader, type SectionKey } from './components/LandingHeader';
import { Method, Steps, TimesBand } from './components/Steps';

export function LandingScreen() {
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const [pos, setPos] = useState<Partial<Record<SectionKey, number>>>({});
  const mark = (k: SectionKey) => (y: number) => setPos((p) => (p[k] === y ? p : { ...p, [k]: y }));
  const jump = (k: SectionKey) =>
    scroll.current?.scrollTo({ y: Math.max(0, (pos[k] ?? 0) - 64), animated: true });

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.white }}>
      <ScrollView ref={scroll} style={{ flex: 1, backgroundColor: colors.white }} stickyHeaderIndices={[0]}>
        <LandingHeader onJump={jump} />
        <Hero />
        <ReferenceStrip />
        <Features onLayout={mark('features')} />
        <TimesBand />
        <Steps />
        <Method onLayout={mark('method')} />
        <Guarantees onLayout={mark('guarantees')} />
        <ClosingCta />
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}
