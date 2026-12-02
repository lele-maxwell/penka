// "/hod/analyses": "Analyses et statistiques" of the whole department. The detailed charts live here.
import { useState } from 'react';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Card, Chips, Col, EmptyState, Row } from '@/components/ui';
import { SEQUENCES } from '@/domain/school-year';

import { useClassOverview } from '../classes/hooks/useClassOverview';
import { Coverage } from '../statistics/components/Coverage';
import { Evolution } from '../statistics/components/Evolution';
import { RateCards } from '../statistics/components/RateCards';
import { RatesByClass } from '../statistics/components/RatesByClass';

import { ClassTable } from './components/ClassTable';
import { RatesByLevel } from './components/RatesByLevel';

export function AnalysesScreen() {
  const query = useClassOverview();
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <Screen
      title="Analyses et statistiques"
      sub="Résultats et progression de toutes les classes du département."
    >
      <QueryGate query={query}>
        {(o) => {
          if (!o.classes.length)
            return (
              <Card>
                <EmptyState icon="chart" title="Aucune classe dans le département" />
              </Card>
            );
          const seq = picked ?? o.currentSequence;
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
              <RateCards classes={o.classes} sequence={seq} />
              <Row>
                <Col min={320}>
                  <RatesByLevel classes={o.classes} sequence={seq} />
                </Col>
                <Col min={320}>
                  <Evolution classes={o.classes} upTo={o.currentSequence} title="Évolution du département" />
                </Col>
              </Row>
              <RatesByClass classes={o.classes} sequence={seq} />
              <ClassTable classes={o.classes} sequence={seq} />
              <Coverage classes={o.classes} />
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
