// Sticky white bar of the home page: logo, section links (computers), sign-in button.
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Logo } from '@/components/brand/Logo';
import { AppText, Button } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import { Inner } from './Section';

export type SectionKey = 'features' | 'method' | 'guarantees';

const LINKS: [SectionKey, string][] = [
  ['features', 'Fonctionnalités'],
  ['method', 'Méthode'],
  ['guarantees', 'Garanties'],
];

export function LandingHeader({ onJump }: { onJump: (k: SectionKey) => void }) {
  const router = useRouter();
  const { isDesktop } = useBreakpoint();
  return (
    <View
      {...ds({ blur: '1' })}
      style={{ borderBottomWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(255,255,255,0.92)' }}
    >
      <Inner
        style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 64 }}
      >
        <Logo size={34} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 26 }}>
          {isDesktop
            ? LINKS.map(([k, l]) => (
                <Pressable key={k} accessibilityRole="link" onPress={() => onJump(k)}>
                  <AppText weight="semibold" color={colors.textSoft} style={{ fontSize: 14 }}>
                    {l}
                  </AppText>
                </Pressable>
              ))
            : null}
          {isDesktop ? (
            <Pressable accessibilityRole="link" onPress={() => router.push('/inscription')}>
              <AppText weight="bold" color={colors.navy} style={{ fontSize: 14 }}>
                Créer mon département
              </AppText>
            </Pressable>
          ) : null}
          <Button label="Se connecter" small icon="arrowRight" onPress={() => router.push('/connexion')} />
        </View>
      </Inner>
    </View>
  );
}
