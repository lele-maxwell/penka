// "/enseignant": light dashboard. Key numbers, what to do, one card per class. Details are in "Mes statistiques".
import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Card, EmptyState, Row, StatCard } from '@/components/ui';
import { pct, summarize } from '@/domain/rates';

import { useSession } from '../auth/SessionProvider';
import { useClassOverview } from '../classes/hooks/useClassOverview';

import { ClassCard } from './components/ClassCard';
import { TodoList } from './components/TodoList';

export function TeacherDashboardScreen() {
  const router = useRouter();
  const { user } = useSession();
  const query = useClassOverview({ mine: true });
  const first = user?.fullName.split(' ').slice(1).join(' ') || user?.fullName;

  return (
    <Screen
      title={`Bonjour ${first ?? ''}`}
      sub={
        query.data
          ? `Semaine ${query.data.week} · Séquence ${query.data.currentSequence} en cours`
          : undefined
      }
    >
      <QueryGate query={query}>
        {(o) => {
          if (!o.classes.length) {
            return (
              <Card>
                <EmptyState
                  icon="layers"
                  title="Aucune classe pour l’instant"
                  text="Votre chef de département vous affectera vos classes."
                />
              </Card>
            );
          }
          const seq = o.currentSequence;
          const entered = o.classes.filter((c) => c.results[seq]);
          const done = o.classes.reduce((s, c) => s + c.progress.done, 0);
          const total = o.classes.reduce((s, c) => s + c.progress.total, 0);
          const rate = summarize(entered.map((c) => c.results[seq]!)).rate;
          return (
            <View style={{ gap: 20 }}>
              <Row gap={12}>
                <StatCard icon="layers" label="Mes classes" value={o.classes.length} />
                <StatCard
                  icon="route"
                  label="Fiches couvertes"
                  value={pct(done, total)}
                  unit="%"
                  hint={`${done} leçons faites`}
                />
                <StatCard
                  icon="chart"
                  label={`Réussite séquence ${seq}`}
                  value={entered.length ? rate : '–'}
                  unit={entered.length ? '%' : undefined}
                />
                <StatCard
                  icon="edit"
                  label="Saisies faites"
                  value={`${entered.length}/${o.classes.length}`}
                  hint={`séquence ${seq}`}
                />
              </Row>
              <TodoList overview={o} />
              <Row gap={12}>
                {o.classes.map((c) => (
                  <ClassCard
                    key={c.cls.id}
                    item={c}
                    sequence={seq}
                    onPress={() => router.push(`/enseignant/progression?classe=${c.cls.id}` as never)}
                  />
                ))}
              </Row>
            </View>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
