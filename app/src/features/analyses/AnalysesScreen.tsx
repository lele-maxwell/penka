// "/hod/analyses" (Analyses et statistiques): the department in detail. Four views, like the
// prototype's HOD tabs: overview, results, progression, teachers. "?vue=resultats" opens a view.
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Card, Chips, EmptyState, Tabs } from '@/components/ui';
import { SEQUENCES } from '@/domain/school-year';

import { useMembers } from '../classes/hooks/queries';
import { useClassOverview } from '../classes/hooks/useClassOverview';
import { HodKpis } from '../hod/components/HodKpis';
import { pupils } from '../hod/components/stats';

import { OverviewTab } from './components/OverviewTab';
import { ProgressTab } from './components/ProgressTab';
import { ResultsTab } from './components/ResultsTab';
import { TeachersTab } from './components/TeachersTab';

type Vue = 'ensemble' | 'resultats' | 'progression' | 'enseignants';

export function AnalysesScreen() {
  const router = useRouter();
  const { vue = 'ensemble' } = useLocalSearchParams<{ vue?: Vue }>();
  const query = useClassOverview();
  const members = useMembers();
  const [picked, setPicked] = useState<number | null>(null);
  const o = query.data;
  const seq = picked ?? o?.currentSequence ?? 1;
  const p = o ? pupils(o.classes) : null;
  return (
    <Screen
      title="Analyses et statistiques"
      sub={
        o && p
          ? `Département ${o.department.subjectName} · ${o.classes.length} classes · ${p.boys + p.girls} élèves`
          : undefined
      }
      actions={
        <Tabs<Vue>
          tabs={[
            { key: 'ensemble', label: 'Vue d’ensemble' },
            { key: 'resultats', label: 'Résultats' },
            { key: 'progression', label: 'Progression' },
            { key: 'enseignants', label: 'Enseignants' },
          ]}
          value={vue}
          onChange={(v) => router.setParams({ vue: v })}
        />
      }
    >
      <QueryGate query={query}>
        {(ov) => {
          if (!ov.classes.length) {
            return (
              <Card>
                <EmptyState icon="chart" title="Aucune classe dans le département" />
              </Card>
            );
          }
          const m = members.data ?? [];
          return (
            <>
              {vue !== 'progression' ? (
                <View>
                  <Chips
                    items={SEQUENCES.filter((s) => s <= ov.currentSequence).map((s) => ({
                      key: String(s),
                      label: `Séquence ${s}`,
                    }))}
                    value={String(seq)}
                    onChange={(k) => setPicked(Number(k))}
                  />
                </View>
              ) : null}
              {vue === 'ensemble' ? <HodKpis classes={ov.classes} sequence={seq} /> : null}
              {vue === 'ensemble' ? <OverviewTab classes={ov.classes} members={m} sequence={seq} /> : null}
              {vue === 'resultats' ? <ResultsTab classes={ov.classes} sequence={seq} /> : null}
              {vue === 'progression' ? <ProgressTab classes={ov.classes} week={ov.week} /> : null}
              {vue === 'enseignants' ? <TeachersTab classes={ov.classes} members={m} sequence={seq} /> : null}
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
