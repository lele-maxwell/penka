// Frame of the signed-in space: checks sign-in and department, then shows the sidebar and the page.
import { Redirect, Slot, useRouter } from 'expo-router';
import { View } from 'react-native';

import { AppShell } from '@/components/layout';
import { LoadingState } from '@/components/ui';
import { fr } from '@/i18n/fr';
import { colors } from '@/theme';

import { useSession } from '../auth/SessionProvider';
import { DepartmentMenu } from '../departments/components/DepartmentSwitcher';
import { useDepartments } from '../departments/DepartmentProvider';

import { navFor } from './nav';
import { SequenceLine, StatusPills, YearCard } from './StatusPills';

export function SpaceLayout() {
  const router = useRouter();
  const { status, user, signOut } = useSession();
  const { active, list, loading } = useDepartments();

  if (status === 'signedOut') return <Redirect href="/connexion" />;
  if (status === 'loading' || loading || !user) return <FullPageLoading />;
  if (!active) return <Redirect href="/departements" />;

  const d = active.department;
  const count = list?.length ?? 0;
  return (
    <AppShell
      sections={navFor(active.role === 'hod')}
      user={{ name: user.fullName, subtitle: fr.roles[active.role] }}
      subtitle={`${d.subjectName} · ${d.schoolName}`}
      countLabel={count > 1 ? `${count} départements` : undefined}
      menu={(close) => <DepartmentMenu close={close} />}
      status={<StatusPills department={d} />}
      sidebarFooter={<YearCard department={d} />}
      accountExtra={<SequenceLine department={d} />}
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
