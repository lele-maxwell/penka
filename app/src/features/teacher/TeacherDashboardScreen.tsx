// "/enseignant": the prototype's teacher dashboard. Key numbers, rates by class, alerts,
// and a link to the detailed statistics.
import { useRouter } from 'expo-router';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Button, Card, Col, EmptyState, LinkCard, Row } from '@/components/ui';

import { useSession } from '../auth/SessionProvider';
import { useClassOverview } from '../classes/hooks/useClassOverview';

import { Alerts } from './components/Alerts';
import { todayLabel } from './components/format';
import { RatesChart } from './components/RatesChart';
import { TeacherKpis } from './components/TeacherKpis';

export function TeacherDashboardScreen() {
  const router = useRouter();
  const { user } = useSession();
  const query = useClassOverview({ mine: true });
  const first = user?.fullName.split(' ').slice(1).join(' ') || user?.fullName || '';
  const o = query.data;

  return (
    <Screen
      title={`Bonjour, ${first}`}
      details={
        o
          ? `${todayLabel()} · Semaine ${o.week} · ${o.classes.length} classe${o.classes.length > 1 ? 's' : ''}`
          : undefined
      }
      actions={
        <>
          <Button
            label="Mon rapport"
            small
            kind="outline"
            icon="file"
            onPress={() => router.push('/enseignant/rapport')}
          />
          <Button
            label="Saisir les résultats"
            small
            icon="edit"
            onPress={() => router.push('/enseignant/sequences')}
          />
        </>
      }
    >
      <QueryGate query={query}>
        {(ov) => {
          if (!ov.classes.length) {
            return (
              <Card style={{ alignItems: 'center', paddingVertical: 40 }}>
                <EmptyState
                  icon="book"
                  title="Aucune classe pour l’instant"
                  text="Votre chef de département vous affecte vos classes dans Penka. Elles apparaîtront ici avec leur fiche de progression."
                />
              </Card>
            );
          }
          return (
            <>
              <TeacherKpis overview={ov} sequence={ov.currentSequence} />
              <Row>
                <Col grow={2} min={420}>
                  <RatesChart classes={ov.classes} sequence={ov.currentSequence} />
                </Col>
                <Col min={300}>
                  <Alerts overview={ov} />
                </Col>
              </Row>
              <LinkCard
                title="Analyses et statistiques"
                text="Détail par classe, répartition garçons et filles, évolution d’une séquence à l’autre."
                cta="Ouvrir les analyses"
                icon="trend"
                onPress={() => router.push('/enseignant/statistiques')}
              />
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
