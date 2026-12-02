// "/hod": light department dashboard. Key numbers and what needs attention; details are in Analyses.
import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Button, Card, Col, EmptyState, Row, StatCard } from '@/components/ui';
import { pct, summarize } from '@/domain/rates';

import { useClassOverview } from '../classes/hooks/useClassOverview';
import { useMembers } from '../classes/hooks/queries';
import { useActiveDepartment } from '../departments/DepartmentProvider';

import { TeacherSummary } from './components/TeacherSummary';
import { WatchList } from './components/WatchList';

export function HodDashboardScreen() {
  const router = useRouter();
  const { department } = useActiveDepartment();
  const query = useClassOverview();
  const members = useMembers();

  return (
    <Screen
      title={`${department.schoolName} – ${department.subjectName}`}
      sub={
        query.data
          ? `${department.schoolYear} · Semaine ${query.data.week} · Séquence ${query.data.currentSequence} en cours`
          : undefined
      }
      actions={
        <Button
          label="Analyses et statistiques"
          kind="secondary"
          iconRight="arrowRight"
          small
          onPress={() => router.push('/hod/analyses')}
        />
      }
    >
      <QueryGate query={query}>
        {(o) => {
          if (!o.classes.length) {
            return (
              <Card>
                <EmptyState
                  icon="layers"
                  title="Commencez par ajouter vos classes"
                  text="Ajoutez les classes du département et affectez-les à vos enseignants."
                  action={{ label: 'Aller à la gestion', onPress: () => router.push('/hod/gestion') }}
                />
              </Card>
            );
          }
          const seq = o.currentSequence;
          const entered = o.classes.filter((c) => c.results[seq]);
          const s = summarize(entered.map((c) => c.results[seq]!));
          const done = o.classes.reduce((a, c) => a + c.progress.done, 0);
          const total = o.classes.reduce((a, c) => a + c.progress.total, 0);
          const teachers = (members.data ?? []).filter((m) => m.status === 'active').length;
          return (
            <View style={{ gap: 20 }}>
              <Row gap={12}>
                <StatCard
                  icon="layers"
                  label="Classes"
                  value={o.classes.length}
                  hint={`${teachers} enseignants actifs`}
                />
                <StatCard icon="route" label="Fiches couvertes" value={pct(done, total)} unit="%" />
                <StatCard
                  icon="chart"
                  label={`Réussite séquence ${seq}`}
                  value={entered.length ? s.rate : '–'}
                  unit={entered.length ? '%' : undefined}
                  hint={entered.length ? `G ${s.rateBoys} % · F ${s.rateGirls} %` : undefined}
                />
                <StatCard
                  icon="edit"
                  label="Saisies faites"
                  value={`${entered.length}/${o.classes.length}`}
                  hint={`séquence ${seq}`}
                />
              </Row>
              <Row>
                <Col min={320}>
                  <WatchList classes={o.classes} sequence={seq} />
                </Col>
                <Col min={320}>
                  <TeacherSummary members={members.data ?? []} classes={o.classes} sequence={seq} />
                </Col>
              </Row>
            </View>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
