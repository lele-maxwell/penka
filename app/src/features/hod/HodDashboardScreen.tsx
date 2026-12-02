// "/hod" (Vue d'ensemble): the prototype's department dashboard. Key numbers, rates by level,
// classes in difficulty, and a link to the detailed analyses.
import { useRouter } from 'expo-router';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Button, Card, Col, EmptyState, LinkCard, Row } from '@/components/ui';

import { useMembers } from '../classes/hooks/queries';
import { useClassOverview } from '../classes/hooks/useClassOverview';
import { useActiveDepartment } from '../departments/DepartmentProvider';

import { HodKpis } from './components/HodKpis';
import { LevelRates } from './components/LevelRates';
import { pupils } from './components/stats';
import { WeakClasses } from './components/WeakClasses';

export function HodDashboardScreen() {
  const router = useRouter();
  const { department } = useActiveDepartment();
  const query = useClassOverview();
  const members = useMembers();
  const o = query.data;
  const teachers = (members.data ?? []).length;
  const p = o ? pupils(o.classes) : null;

  return (
    <Screen
      title={`Département ${department.subjectName}`}
      sub={
        o && p
          ? `${department.schoolName} · ${o.classes.length} classes · ${teachers} enseignants · ${p.boys + p.girls} élèves`
          : undefined
      }
      actions={
        <Button
          label="Ouvrir le rapport du CE"
          small
          icon="file"
          onPress={() => router.push('/hod/rapport')}
        />
      }
    >
      <QueryGate query={query}>
        {(ov) => {
          if (!ov.classes.length) {
            return (
              <Card>
                <EmptyState
                  icon="layers"
                  title="Commencez par ajouter vos classes"
                  text="Ajoutez les classes du département et affectez-les à vos enseignants."
                  action={{ label: 'Enseignants et classes', onPress: () => router.push('/hod/gestion') }}
                />
              </Card>
            );
          }
          const s = ov.currentSequence;
          return (
            <>
              <HodKpis classes={ov.classes} sequence={s} />
              <Row>
                <Col grow={2} min={440}>
                  <LevelRates classes={ov.classes} sequence={s} />
                </Col>
                <Col min={300}>
                  <WeakClasses classes={ov.classes} sequence={s} />
                </Col>
              </Row>
              <LinkCard
                title="Analyses et statistiques"
                text="Garçons et filles, couverture des programmes, statut des saisies par enseignant."
                cta="Ouvrir les analyses"
                icon="trend"
                onPress={() => router.push('/hod/analyses')}
              />
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
