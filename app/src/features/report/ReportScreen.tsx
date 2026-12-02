// "/hod/rapport": the CE report, rédigé par le système from the numbers, then read and edited by the HOD.
import { useState } from 'react';
import { Platform, View } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { useToast } from '@/components/feedback/Toast';
import { Icon } from '@/components/icons/Icon';
import { Screen } from '@/components/layout';
import { AppText, Button, Card, Chips } from '@/components/ui';
import { buildReport } from '@/domain/report';
import { SEQUENCES } from '@/domain/school-year';
import { colors } from '@/theme';

import { useMembers } from '../classes/hooks/queries';
import { useClassOverview, type Overview } from '../classes/hooks/useClassOverview';
import { useActiveDepartment } from '../departments/DepartmentProvider';

import { DataTable } from './components/DataTable';
import { Members } from './components/Members';
import { Heading, Paper } from './components/Paper';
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
  const members = useMembers();
  const [picked, setPicked] = useState<number | null>(null);
  const seq = picked ?? department.currentSequence;
  const draft = useReportDraft(departmentId, seq);
  const toast = useToast();
  const canPrint = Platform.OS === 'web' && typeof window !== 'undefined';
  const edited = Object.keys(draft.edits).length > 0;

  return (
    <Screen
      title="Rapport du Conseil d’Enseignement"
      sub={`Séquence ${seq} · même structure que le rapport du département`}
      actions={
        <>
          {edited ? (
            <Button
              label="Revenir au texte du système"
              kind="outline"
              small
              icon="swap"
              onPress={draft.reset}
            />
          ) : null}
          {canPrint ? (
            <Button
              label="Imprimer ou PDF"
              kind="outline"
              small
              icon="download"
              onPress={() => window.print()}
            />
          ) : null}
        </>
      }
    >
      <QueryGate query={query}>
        {(o) => {
          const sections = buildReport(toInput(o, seq));
          const missing = o.classes.filter((c) => !c.results[seq]).length;
          const m = members.data ?? [];
          const hod = m.find((x) => x.role === 'hod')?.fullName ?? '';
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
              <Card i={2} style={{ backgroundColor: colors.light, borderColor: colors.light2 }}>
                <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                  <Icon name="sparkle" color={colors.navy} />
                  <AppText color={colors.navy} style={{ flex: 1 }}>
                    {`Les tableaux sont remplis à partir des saisies. Les rubriques sont rédigées par le système à partir des chiffres, puis relues par vous.${missing ? ` ${missing} classe(s) sans résultats ne sont pas comptées.` : ''}${o.closed.has(seq) ? '' : ' La séquence est encore ouverte : les chiffres peuvent changer jusqu’à sa clôture.'}`}
                  </AppText>
                </View>
              </Card>
              <Paper department={o.department} sequence={seq} hodName={hod}>
                <Heading title="MEMBRES DU DÉPARTEMENT" source="auto" />
                <Members members={m} classes={o.classes} />
                {sections.map((s, k) =>
                  k === 1 ? (
                    <View key={`${seq}-data`}>
                      <Heading n="2." title={`DONNÉES PÉDAGOGIQUES DE LA SÉQUENCE ${seq}`} source="auto" />
                      <DataTable classes={o.classes} sequence={seq} />
                      <SectionEditor
                        n="3."
                        title={s.title}
                        text={draft.edits[s.key] ?? s.text}
                        edited={draft.edits[s.key] !== undefined}
                        onSave={(t) => {
                          draft.setText(s.key, t);
                          toast.show('Rubrique enregistrée.');
                        }}
                      />
                    </View>
                  ) : (
                    <SectionEditor
                      key={`${seq}-${s.key}`}
                      n={`${k === 0 ? 1 : k + 2}.`}
                      title={s.title}
                      text={draft.edits[s.key] ?? s.text}
                      edited={draft.edits[s.key] !== undefined}
                      onSave={(t) => {
                        draft.setText(s.key, t);
                        toast.show('Rubrique enregistrée.');
                      }}
                    />
                  ),
                )}
              </Paper>
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
