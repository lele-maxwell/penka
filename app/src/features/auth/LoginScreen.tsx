// "/connexion": sign in with e-mail and password.
import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppText, Button, Notice, TextField } from '@/components/ui';
import { colors } from '@/theme';

import { AuthLayout } from './components/AuthLayout';
import { DemoAccounts } from './components/DemoAccounts';
import { useSignIn } from './hooks/useAuthActions';
import { useSession } from './SessionProvider';

export function LoginScreen() {
  const router = useRouter();
  const { status } = useSession();
  const { run, busy, error } = useSignIn();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (status === 'signedIn') return <Redirect href="/departements?suivant=1" />;

  const submit = async (e = email, p = password) => {
    if (await run(e, p)) router.replace('/departements?suivant=1');
  };

  return (
    <AuthLayout
      title="Connexion"
      sub="Retrouvez la progression et les résultats de vos classes."
      footer={
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <AppText>Chef de département ?</AppText>
          <Button
            label="Créer mon département"
            kind="ghost"
            small
            onPress={() => router.push('/inscription')}
          />
        </View>
      }
    >
      <TextField
        label="Adresse e-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        placeholder="nom@exemple.cm"
      />
      <TextField
        label="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoComplete="current-password"
        onSubmitEditing={() => submit()}
      />
      {error ? <Notice tone="error">{error}</Notice> : null}
      <Button label="Se connecter" onPress={() => submit()} loading={busy} full />
      <AppText variant="small" color={colors.muted}>
        Enseignant : utilisez le lien d’invitation reçu de votre chef de département pour créer votre accès.
      </AppText>
      <DemoAccounts
        onPick={(e, p) => {
          setEmail(e);
          setPassword(p);
          void submit(e, p);
        }}
      />
    </AuthLayout>
  );
}
