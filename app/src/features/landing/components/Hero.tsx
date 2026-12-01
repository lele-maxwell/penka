import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors } from '@/theme';

export function Hero() {
  const router = useRouter();
  const { isPhone } = useBreakpoint();
  return (
    <View style={{ gap: 18, maxWidth: 720 }}>
      <AppText variant="label" color={colors.onNavySoft}>
        Suivi pédagogique des départements
      </AppText>
      <AppText
        variant="display"
        color={colors.white}
        accessibilityRole="header"
        style={isPhone ? { fontSize: 28, lineHeight: 34 } : { fontSize: 44, lineHeight: 52 }}
      >
        La progression et les résultats de vos classes, au même endroit.
      </AppText>
      <AppText color={colors.sidebarText} style={{ fontSize: 16, lineHeight: 25 }}>
        Chef de département, créez votre département et invitez vos enseignants. Penka suit la progression de
        chaque classe face aux fiches nationales, calcule les statistiques de chaque séquence et prépare le
        rapport du Conseil d’Enseignement.
      </AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
        <Button
          label="Créer mon département"
          iconRight="arrowRight"
          onPress={() => router.push('/inscription')}
          style={{ backgroundColor: colors.accent, borderColor: colors.accent }}
        />
        <Button label="J’ai déjà un compte" kind="secondary" onPress={() => router.push('/connexion')} />
      </View>
    </View>
  );
}
