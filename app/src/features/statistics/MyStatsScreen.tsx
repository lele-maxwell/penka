// "/enseignant/statistiques": the teacher's own statistics, for their classes only.
import { useState } from 'react';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Card, Chips, Col, EmptyState, Row } from '@/components/ui';
import { SEQUENCES } from '@/domain/school-year';

import { useClassOverview } from '../classes/hooks/useClassOverview';

import { Coverage } from './components/Coverage';
import { Evolution } from './components/Evolution';
import { RateCards } from './components/RateCards';
import { RatesByClass } from './components/RatesByClass';

export function MyStatsScreen() {
  const query = useClassOverview({ mine: true });
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <Screen title="Mes statistiques" sub="Résultats et progression de vos classes.">
      <QueryGate query={query}>
        {(o) => {
          if (!o.classes.length)
            return (
              <Card>
                <EmptyState icon="chart" title="Aucune classe pour l’instant" />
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
              <RatesByClass classes={o.classes} sequence={seq} />
              <Row>
                <Col min={320}>
                  <Evolution classes={o.classes} upTo={o.currentSequence} />
                </Col>
                <Col min={320}>
                  <Coverage classes={o.classes} />
                </Col>
              </Row>
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
