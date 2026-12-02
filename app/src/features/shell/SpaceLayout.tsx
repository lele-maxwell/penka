// Frame of the signed-in space: checks sign-in and department, then shows the sidebar and the page.
import { Redirect, Slot, useRouter } from 'expo-router';
import { View } from 'react-native';

import { AppShell } from '@/components/layout';
import { LoadingState } from '@/components/ui';
import { fr } from '@/i18n/fr';
import { colors } from '@/theme';

import { useSession } from '../auth/SessionProvider';
import { DepartmentSwitcher } from '../departments/components/DepartmentSwitcher';
import { useDepartments } from '../departments/DepartmentProvider';

import { navFor } from './nav';

export function SpaceLayout() {
  const router = useRouter();
  const { status, user, signOut } = useSession();
  const { active, loading } = useDepartments();

  if (status === 'signedOut') return <Redirect href="/connexion" />;
  if (status === 'loading' || loading || !user) return <FullPageLoading />;
  if (!active) return <Redirect href="/departements" />;

  const isHod = active.role === 'hod';
  return (
    <AppShell
      sections={navFor(isHod)}
      sidebarTop={<DepartmentSwitcher />}
      user={{ name: user.fullName, subtitle: fr.roles[active.role] }}
      phoneSubtitle={`${active.department.schoolName} · ${active.department.subjectName}`}
      onSignOut={async () => {
        await signOut();
        router.replace('/connexion');
      }}
    >
      <Slot />
    </AppShell>
  );
}

function FullPageLoading() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.background }}>
      <LoadingState />
    </View>
  );
}
