// "/connexion": sign in with e-mail and password. Split page on computers (navy panel + form).
import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { isMockApi } from '@/api';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button, Notice, TextField } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors } from '@/theme';

import { DemoAccounts } from './components/DemoAccounts';
import { LoginBand, LoginPanel } from './components/LoginPanel';
import { useSignIn } from './hooks/useAuthActions';
import { useSession } from './SessionProvider';

export function LoginScreen() {
  const router = useRouter();
  const { isDesktop: wide } = useBreakpoint();
  const { status } = useSession();
  const { run, busy, error } = useSignIn();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (status === 'signedIn') return <Redirect href="/departements?suivant=1" />;

  const submit = async () => {
    if (await run(email, password)) router.replace('/departements?suivant=1');
  };

  const links: [string, string, string][] = [
    ['Chef de département sans compte ?', 'Créer mon département', '/inscription'],
  ];
  if (isMockApi)
    links.push(['Vous avez reçu une invitation ?', 'Rejoindre un département', '/invitation/DEMO-KAMGA']);

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.white }}>
      {wide ? <LoginPanel /> : null}
      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: wide ? 'center' : 'flex-start',
          padding: wide ? 24 : 0,
        }}
      >
        {!wide ? <LoginBand /> : null}
        <View
          {...anim('up', 1)}
          style={{
            width: '100%',
            maxWidth: 430,
            alignSelf: 'center',
            padding: wide ? 0 : 20,
            paddingTop: wide ? 0 : 22,
            paddingBottom: wide ? 0 : 32,
          }}
        >
          {wide ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => router.replace('/')}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 30 }}
            >
              <Icon name="arrowLeft" size={15} color={colors.muted} />
              <AppText weight="medium" color={colors.muted} style={{ fontSize: 13 }}>
                Retour à l’accueil
              </AppText>
            </Pressable>
          ) : null}
          <AppText
            weight="extrabold"
            accessibilityRole="header"
            color={colors.text}
            style={{ fontSize: wide ? 32 : 26, lineHeight: wide ? 40 : 32, letterSpacing: -1 }}
          >
            {'Bon retour '}
            <AppText weight="extrabold" color={colors.accent} style={{ fontSize: wide ? 38 : 30 }}>
              parmi nous
            </AppText>
          </AppText>
          <AppText color={colors.muted} style={{ marginTop: 6 }}>
            {isMockApi
              ? 'Choisissez un profil de démonstration, ou saisissez vos identifiants.'
              : 'Connectez-vous avec votre adresse e-mail.'}
          </AppText>
          <View style={{ gap: 16, marginTop: wide ? 26 : 20 }}>
            <DemoAccounts
              selected={email}
              onPick={(e, p) => {
                setEmail(e);
                setPassword(p);
              }}
            />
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
              onSubmitEditing={submit}
            />
            {error ? <Notice tone="error">{error}</Notice> : null}
          </View>
          <Button
            label="Se connecter"
            big
            icon="arrowRight"
            full
            loading={busy}
            onPress={submit}
            style={{ marginTop: 24 }}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              justifyContent: 'center',
              marginTop: 16,
            }}
          >
            <Icon name="shield" size={14} color={colors.muted} />
            <AppText variant="small">
              {isMockApi ? 'Démonstration : données fictives.' : 'Aucune donnée d’élève n’est enregistrée.'}
            </AppText>
          </View>
          <View
            style={{ marginTop: 22, paddingTop: 18, borderTopWidth: 1, borderColor: colors.border, gap: 10 }}
          >
            {links.map(([q, l, href]) => (
              <View
                key={l}
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <AppText color={colors.muted} style={{ fontSize: 13 }}>
                  {q}
                </AppText>
                <Pressable accessibilityRole="link" onPress={() => router.push(href as never)}>
                  <AppText weight="bold" color={colors.accent} style={{ fontSize: 13 }}>
                    {l}
                  </AppText>
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
