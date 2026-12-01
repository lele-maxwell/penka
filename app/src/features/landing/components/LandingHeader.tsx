import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui';

export function LandingHeader() {
  const router = useRouter();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <Logo size={34} onNavy />
      <Button label="Se connecter" kind="secondary" small onPress={() => router.push('/connexion')} />
    </View>
  );
}
