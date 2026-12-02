import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Logo } from '@/components/brand/Logo';
import { AppText, Button } from '@/components/ui';
import { colors } from '@/theme';

export function NotFoundScreen() {
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        padding: 24,
        backgroundColor: colors.white,
      }}
    >
      <Logo size={40} withName={false} />
      <AppText variant="h1" align="center">
        Page introuvable
      </AppText>
      <AppText align="center">Cette adresse n’existe pas ou n’est plus disponible.</AppText>
      <Button label="Retour à l’accueil" onPress={() => router.replace('/')} />
    </View>
  );
}
