// "/enseignant/rapport" (Mon rapport): the teacher's own report for one séquence, rédigé par le système
// from their classes (lessons against the fiche, séquence results), then read, edited and printed.
import { useState } from 'react';
import { Platform } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { useToast } from '@/components/feedback/Toast';
import { Screen } from '@/components/layout';
import { AppText, Button, Card, Chips, EmptyState } from '@/components/ui';
import { SEQUENCES } from '@/domain/school-year';
import { buildTeacherReport } from '@/domain/teacher-report';
import { colors } from '@/theme';

import { useSession } from '../auth/SessionProvider';
import { useClassOverview, type ClassOverview } from '../classes/hooks/useClassOverview';
import { useActiveDepartment } from '../departments/DepartmentProvider';

import { MyClassesTable } from './components/MyClassesTable';
import { Heading, Paper } from './components/Paper';
import { SectionEditor } from './components/SectionEditor';
import { useReportDraft } from './hooks/useReportDraft';

const toClass = (c: ClassOverview, seq: number) => ({
  name: c.cls.name,
  level: c.cls.level,
  teacher: c.teacher?.fullName ?? '—',
  counts: c.results[seq],
  previous: c.results[seq - 1],
  progress: {
    done: c.progress.done,
    expected: c.progress.expected,
    total: c.progress.total,
    statusKey: c.progress.status.key,
    statusLabel: c.progress.status.label,
  },
});

export function TeacherReportScreen() {
  const { departmentId, department, memberId } = useActiveDepartment();
  const { user } = useSession();
  const query = useClassOverview({ mine: true });
  const [picked, setPicked] = useState<number | null>(null);
  const seq = picked ?? department.currentSequence;
  const draft = useReportDraft(departmentId, seq, memberId);
  const toast = useToast();
  const canPrint = Platform.OS === 'web' && typeof window !== 'undefined';
  const name = user?.fullName ?? '';

  return (
    <Screen
      title="Mon rapport"
      actions={
        <>
          {Object.keys(draft.edits).length ? (
            <Button
              label="Revenir au texte du système"
              kind="outline"
              small
              icon="swap"
              onPress={draft.reset}
            />
          ) : null}
          {canPrint ? (
            <Button label="Imprimer ou PDF" small icon="download" onPress={() => window.print()} />
          ) : null}
        </>
      }
    >
      <QueryGate query={query}>
        {(o) => {
          if (!o.classes.length) {
            return (
              <Card>
                <EmptyState icon="file" title="Aucune classe pour l’instant" />
              </Card>
            );
          }
          const sections = buildTeacherReport({
            teacher: name,
            subjectName: o.department.subjectName,
            sequence: seq,
            classes: o.classes.map((c) => toClass(c, seq)),
          });
          const save = (key: string) => (t: string) => {
            draft.setText(key, t);
            toast.show('Rubrique enregistrée.');
          };
          return (
            <>
              <Chips
                items={SEQUENCES.filter((s) => s <= o.currentSequence).map((s) => ({
                  key: String(s),
                  label: `Séquence ${s}`,
                }))}
                value={String(seq)}
                onChange={(k) => setPicked(Number(k))}
              />
              <Card i={2} style={{ backgroundColor: colors.background }}>
                <AppText color={colors.textSoft}>
                  Rédigé par le système, à relire puis à remettre au chef de département.
                </AppText>
              </Card>
              <Paper
                department={o.department}
                sequence={seq}
                hodName={name}
                title={`RAPPORT DE L’ENSEIGNANT · ${name.toUpperCase()}`}
                signatures={['L’ENSEIGNANT', 'LE CHEF DE DÉPARTEMENT']}
              >
                <Heading n="1." title={`MES CLASSES · SÉQUENCE ${seq}`} source="auto" />
                <MyClassesTable classes={o.classes} sequence={seq} />
                {sections.map((s, k) => (
                  <SectionEditor
                    key={`${seq}-${s.key}`}
                    n={`${k + 2}.`}
                    title={s.title}
                    text={draft.edits[s.key] ?? s.text}
                    edited={draft.edits[s.key] !== undefined}
                    onSave={save(s.key)}
                  />
                ))}
              </Paper>
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
