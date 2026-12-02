// Analyses › Progression: lessons done against the fiche for every class, and the exam classes.
import { useState } from 'react';
import { View } from 'react-native';

import { Legend } from '@/components/charts';
import { AppText, Badge, Card, ProgressBar, Row, SectionTitle, Tabs } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { isExamLevel } from '@/domain/levels';
import { YEAR_WEEKS } from '@/domain/school-year';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { signed } from '../../teacher/components/format';

const barColor = (k: string) => (k === 'late' ? colors.red : k === 'slightlyLate' ? '#F59E0B' : colors.navy);
const statusLabel = (c: ClassOverview) =>
  c.progress.status.key === 'onTrack'
    ? c.progress.status.label
    : `${c.progress.status.label} · ${signed(c.progress.status.gap)}`;

export function ProgressTab({ classes, week }: { classes: ClassOverview[]; week: number }) {
  const [view, setView] = useState<'classes' | 'examens'>('classes');
  const { isPhone: narrow } = useBreakpoint();
  const exam = classes.filter((c) => isExamLevel(c.cls.level));
  return (
    <>
      <Tabs
        tabs={[
          { key: 'classes', label: 'Par classe' },
          { key: 'examens', label: 'Classes d’examen' },
        ]}
        value={view}
        onChange={setView}
      />
      {view === 'classes' ? (
        <Card i={3}>
          <SectionTitle
            title="Leçons faites et attendues"
            sub={`Semaine ${week} · trait foncé = position attendue aujourd’hui selon la fiche`}
            right={
              <Legend
                items={[
                  { color: colors.navy, label: 'À jour / avance' },
                  { color: '#F59E0B', label: 'Léger retard' },
                  { color: colors.red, label: 'En retard' },
                ]}
              />
            }
          />
          {classes.map((c) => {
            const p = c.progress;
            const bar = (
              <ProgressBar value={p.donePct} marker={p.expectedPct} color={barColor(p.status.key)} />
            );
            const count = (
              <AppText
                mono
                variant="small"
                weight="bold"
                color={colors.text}
              >{`${p.done}/${p.expected}`}</AppText>
            );
            if (narrow) {
              return (
                <View
                  key={c.cls.id}
                  style={{ paddingVertical: 12, borderTopWidth: 1, borderColor: '#EEF2F7' }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 9 }}>
                    <AppText
                      weight="bold"
                      color={colors.text}
                      style={{ flex: 1, fontSize: 14 }}
                      numberOfLines={1}
                    >
                      {`${c.cls.name} · ${c.teacher?.fullName.split(' ')[0] ?? ''}`}
                    </AppText>
                    <Badge label={statusLabel(c)} tone={p.status.tone} dot />
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <View style={{ flex: 1 }}>{bar}</View>
                    {count}
                  </View>
                </View>
              );
            }
            return (
              <View
                key={c.cls.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingVertical: 8,
                  borderTopWidth: 1,
                  borderColor: '#EEF2F7',
                }}
              >
                <View style={{ width: 130 }}>
                  <AppText weight="bold" color={colors.text} style={{ fontSize: 13 }}>
                    {c.cls.name}
                  </AppText>
                  <AppText variant="small" style={{ fontSize: 11 }}>
                    {c.teacher?.fullName.split(' ')[0] ?? '—'}
                  </AppText>
                </View>
                <View style={{ flex: 1 }}>{bar}</View>
                <View style={{ width: 54, alignItems: 'flex-end' }}>{count}</View>
                <View style={{ width: 130, alignItems: 'flex-end' }}>
                  <Badge label={statusLabel(c)} tone={p.status.tone} dot />
                </View>
              </View>
            );
          })}
        </Card>
      ) : (
        <Row>
          {exam.length === 0 ? <AppText>Aucune classe d’examen dans le département.</AppText> : null}
          {exam.map((c, k) => {
            const p = c.progress;
            const ex = c.cls.level === '3e' ? 'BEPC' : c.cls.level === '1ère' ? 'Probatoire' : 'Baccalauréat';
            const weeksLeft = Math.max(1, YEAR_WEEKS - week);
            const need = Math.ceil(((p.total - p.done) / weeksLeft) * 10) / 10;
            const ok = need <= c.cls.hoursPerWeek;
            return (
              <Card i={Math.min(10, k + 3)} key={c.cls.id} style={{ flexGrow: 1, flexBasis: 280 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <AppText variant="h3">{c.cls.name}</AppText>
                  <Badge label={ex} />
                </View>
                <AppText variant="small" style={{ marginTop: 4 }}>
                  {c.teacher?.fullName ?? '—'}
                </AppText>
                <View style={{ marginTop: 14 }}>
                  <ProgressBar value={p.donePct} marker={p.expectedPct} />
                </View>
                <AppText
                  variant="small"
                  style={{ marginTop: 8 }}
                >{`${p.done}/${p.total} leçons · ${weeksLeft} semaines avant la fin de l’année`}</AppText>
                <AppText
                  weight="bold"
                  color={ok ? colors.green : colors.red}
                  style={{ marginTop: 8, fontSize: 13 }}
                >
                  {`Rythme nécessaire : ${need} leçon(s)/semaine ${ok ? '(tenable)' : '(rattrapage requis)'}`}
                </AppText>
              </Card>
            );
          })}
        </Row>
      )}
    </>
  );
}
