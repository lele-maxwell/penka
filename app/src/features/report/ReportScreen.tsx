// "/hod/rapport": the CE report, rédigé par le système from the numbers, then read and edited by the HOD.
import { useState } from 'react';
import { Platform, View } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { useToast } from '@/components/feedback/Toast';
import { Screen } from '@/components/layout';
import { Button, Chips, Notice } from '@/components/ui';
import { buildReport } from '@/domain/report';
import { SEQUENCES } from '@/domain/school-year';

import { useClassOverview, type Overview } from '../classes/hooks/useClassOverview';
import { useActiveDepartment } from '../departments/DepartmentProvider';
import { ClassTable } from '../analyses/components/ClassTable';

import { ReportHeader } from './components/ReportHeader';
import { SectionEditor } from './components/SectionEditor';
import { useReportDraft } from './hooks/useReportDraft';

const toInput = (o: Overview, sequence: number) => ({
  schoolName: o.department.schoolName,
  subjectName: o.department.subjectName,
  schoolYear: o.department.schoolYear,
  sequence,
  classes: o.classes.map((c) => ({
    name: c.cls.name,
    level: c.cls.level,
    teacher: c.teacher?.fullName ?? '—',
    counts: c.results[sequence],
    progress: {
      done: c.progress.done,
      expected: c.progress.expected,
      total: c.progress.total,
      statusKey: c.progress.status.key,
      statusLabel: c.progress.status.label,
    },
  })),
});

export function ReportScreen() {
  const { departmentId, department } = useActiveDepartment();
  const query = useClassOverview();
  const [picked, setPicked] = useState<number | null>(null);
  const seq = picked ?? department.currentSequence;
  const draft = useReportDraft(departmentId, seq);
  const toast = useToast();
  const canPrint = Platform.OS === 'web' && typeof window !== 'undefined';

  return (
    <Screen
      title="Rapport du CE"
      sub="Rédigé par le système à partir des chiffres saisis. Relisez, corrigez puis imprimez."
      actions={
        canPrint ? (
          <Button label="Imprimer" icon="printer" kind="secondary" small onPress={() => window.print()} />
        ) : null
      }
    >
      <QueryGate query={query}>
        {(o) => {
          const sections = buildReport(toInput(o, seq));
          return (
            <View style={{ gap: 16 }}>
              <Chips
                items={SEQUENCES.filter((s) => s <= o.currentSequence).map((s) => ({
                  key: String(s),
                  label: `Séquence ${s}`,
                }))}
                value={String(seq)}
                onChange={(k) => setPicked(Number(k))}
              />
              {!o.closed.has(seq) ? (
                <Notice tone="warning">
                  Cette séquence est encore ouverte : les chiffres peuvent changer jusqu’à sa clôture.
                </Notice>
              ) : null}
              <ReportHeader department={o.department} sequence={seq} />
              {sections.map((s) => (
                <SectionEditor
                  key={`${seq}-${s.key}`}
                  title={s.title}
                  text={draft.edits[s.key] ?? s.text}
                  edited={draft.edits[s.key] !== undefined}
                  onSave={(t) => {
                    draft.setText(s.key, t);
                    toast.show('Section enregistrée.');
                  }}
                />
              ))}
              <ClassTable classes={o.classes} sequence={seq} />
              {Object.keys(draft.edits).length ? (
                <Button
                  label="Revenir au texte du système"
                  kind="ghost"
                  icon="swap"
                  small
                  onPress={draft.reset}
                  style={{ alignSelf: 'flex-start' }}
                />
              ) : null}
            </View>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
