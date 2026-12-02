// "/hod/gestion": teachers and invitations, classes, séquences.
import { useState } from 'react';

import { Screen } from '@/components/layout';
import { ErrorState, LoadingState, Tabs } from '@/components/ui';

import { useClasses, useMembers, usePeriods } from '../classes/hooks/queries';
import { useActiveDepartment } from '../departments/DepartmentProvider';

import { ClassesTab } from './components/ClassesTab';
import { MembersTab } from './components/MembersTab';
import { SequencesTab } from './components/SequencesTab';

type Tab = 'ens' | 'cls' | 'seq';

export function ManagementScreen() {
  const { department } = useActiveDepartment();
  const members = useMembers();
  const classes = useClasses();
  const periods = usePeriods();
  const [tab, setTab] = useState<Tab>('ens');
  const failed = members.error ?? classes.error ?? periods.error;
  const ready = members.data && classes.data && periods.data;

  return (
    <Screen
      title="Gestion du département"
      sub={`${department.subjectName} · ${department.schoolName}. Chaque enseignant peut avoir autant de classes que nécessaire.`}
    >
      <Tabs<Tab>
        tabs={[
          { key: 'ens', label: `Enseignants${members.data ? ` (${members.data.length})` : ''}` },
          { key: 'cls', label: `Classes${classes.data ? ` (${classes.data.length})` : ''}` },
          { key: 'seq', label: 'Séquences' },
        ]}
        value={tab}
        onChange={setTab}
      />
      {failed ? (
        <ErrorState message={failed} onRetry={() => [members, classes, periods].forEach((q) => q.reload())} />
      ) : null}
      {!ready && !failed ? <LoadingState /> : null}
      {ready && tab === 'ens' ? (
        <MembersTab members={members.data!} classes={classes.data!} onAssign={() => setTab('cls')} />
      ) : null}
      {ready && tab === 'cls' ? <ClassesTab classes={classes.data!} members={members.data!} /> : null}
      {ready && tab === 'seq' ? (
        <SequencesTab periods={periods.data!} current={department.currentSequence} />
      ) : null}
    </Screen>
  );
}
