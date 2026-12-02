// "/enseignant/statistiques" (Analyses et statistiques): the teacher's own classes in detail.
import { useState } from 'react';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Card, Chips, Col, EmptyState, Row } from '@/components/ui';
import { SEQUENCES } from '@/domain/school-year';

import { useClassOverview } from '../classes/hooks/useClassOverview';
import { TeacherKpis } from '../teacher/components/TeacherKpis';

import { ClassList } from './components/ClassList';
import { Evolution } from './components/Evolution';
import { SexCard } from './components/SexCard';

export function MyStatsScreen() {
  const query = useClassOverview({ mine: true });
  const [picked, setPicked] = useState<number | null>(null);
  const o = query.data;
  const seq = picked ?? o?.currentSequence ?? 1;
  const pupils = o ? o.classes.reduce((s, c) => s + c.cls.boys + c.cls.girls, 0) : 0;
  return (
    <Screen
      title="Analyses et statistiques"
      sub={o ? `Séquence ${seq} · ${o.classes.length} classes · ${pupils} élèves` : undefined}
    >
      <QueryGate query={query}>
        {(ov) => {
          if (!ov.classes.length) {
            return (
              <Card>
                <EmptyState icon="chart" title="Aucune classe pour l’instant" />
              </Card>
            );
          }
          return (
            <>
              <Chips
                items={SEQUENCES.filter((s) => s <= ov.currentSequence).map((s) => ({
                  key: String(s),
                  label: `Séquence ${s}`,
                }))}
                value={String(seq)}
                onChange={(k) => setPicked(Number(k))}
              />
              <TeacherKpis overview={ov} sequence={seq} />
              <ClassList classes={ov.classes} sequence={seq} />
              <Row>
                <Col min={300}>
                  <SexCard classes={ov.classes} sequence={seq} />
                </Col>
                <Col grow={2} min={320}>
                  <Evolution classes={ov.classes} upTo={ov.currentSequence} />
                </Col>
              </Row>
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
