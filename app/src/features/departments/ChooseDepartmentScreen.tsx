// "/departements": pick the department to work in. Shown after sign-in when there are several.
import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText, Button, EmptyState, ErrorState, LoadingState } from '@/components/ui';
import { colors } from '@/theme';

import { AuthLayout } from '../auth/components/AuthLayout';
import { useSession } from '../auth/SessionProvider';

import { DepartmentCard } from './components/DepartmentCard';
import { NewDepartmentSheet } from './components/NewDepartmentSheet';
import { homeOf, useDepartments } from './DepartmentProvider';

export function ChooseDepartmentScreen() {
  const router = useRouter();
  const { status, user, signOut } = useSession();
  const { list, loading, error, reload, active, select } = useDepartments();
  const [creating, setCreating] = useState(false);
  // After sign-in (?suivant=1) someone with a single department goes straight to it.
  const { suivant } = useLocalSearchParams<{ suivant?: string }>();

  if (status === 'signedOut') return <Redirect href="/connexion" />;
  if (suivant && list?.length === 1) return <Redirect href={homeOf(list[0]) as never} />;

  const open = (id: string) => {
    select(id);
    const d = list?.find((x) => x.department.id === id);
    router.replace((d ? homeOf(d) : '/enseignant') as never);
  };

  return (
    <AuthLayout
      title="Vos"
      accent="départements"
      sub={
        user ? `Bonjour ${user.fullName}. Choisissez le département dans lequel vous travaillez.` : undefined
      }
      back={{ label: 'Connexion', href: '/connexion' }}
      footer={
        <Button
          label="Se déconnecter"
          kind="ghost"
          icon="logout"
          onPress={signOut}
          style={{ alignSelf: 'center' }}
        />
      }
    >
      {loading || status === 'loading' ? <LoadingState /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {list && list.length === 0 ? (
        <EmptyState
          icon="building"
          title="Aucun département pour l’instant"
          text="Créez votre département si vous êtes chef de département, ou demandez une invitation à votre chef de département."
        />
      ) : null}
      <View style={{ gap: 10 }}>
        {list?.map((d) => (
          <DepartmentCard
            key={d.department.id}
            item={d}
            active={active?.department.id === d.department.id}
            onPress={() => open(d.department.id)}
          />
        ))}
      </View>
      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
          <Icon name="shield" size={14} color={colors.muted} />
          <AppText variant="small" style={{ flex: 1 }}>
            Chaque département est privé. Ses données ne sont jamais visibles depuis un autre, même dans le
            même établissement.
          </AppText>
        </View>
        <Button
          label="Créer un autre département"
          kind="outline"
          icon="plus"
          onPress={() => setCreating(true)}
          style={{ alignSelf: 'flex-start' }}
        />
      </View>
      <NewDepartmentSheet
        visible={creating}
        onClose={() => setCreating(false)}
        onCreated={(id) => {
          setCreating(false);
          select(id);
          router.replace('/hod');
        }}
      />
    </AuthLayout>
  );
}
