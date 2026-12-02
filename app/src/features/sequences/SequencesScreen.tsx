// "/enseignant/sequences": enter class counts per séquence for each of my classes.
import { useState } from 'react';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Screen } from '@/components/layout';
import { Card, Chips, EmptyState, Notice, SectionTitle } from '@/components/ui';
import { SEQUENCES } from '@/domain/school-year';

import { useClassOverview } from '../classes/hooks/useClassOverview';

import { ResultRow } from './components/ResultRow';
import { ResultSheet } from './components/ResultSheet';

export function SequencesScreen() {
  const query = useClassOverview({ mine: true });
  const [picked, setPicked] = useState<number | null>(null);
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <Screen
      title="Résultats des séquences"
      sub="Effectifs de chaque classe : évalués et moyennes ≥ 10, garçons et filles. Aucun nom d’élève."
    >
      <QueryGate query={query}>
        {(o) => {
          const seq = picked ?? o.currentSequence;
          const closed = o.closed.has(seq);
          const entered = o.classes.filter((c) => c.results[seq]).length;
          const edit = o.classes.find((c) => c.cls.id === editing);
          return (
            <>
              <Chips
                items={SEQUENCES.map((s) => ({
                  key: String(s),
                  label: `Séquence ${s}${o.closed.has(s) ? ' · clôturée' : ''}`,
                }))}
                value={String(seq)}
                onChange={(k) => setPicked(Number(k))}
              />
              {closed ? (
                <Notice tone="info" icon="lock">
                  Cette séquence est clôturée par le chef de département. Les résultats ne peuvent plus être
                  modifiés.
                </Notice>
              ) : null}
              <Card>
                <SectionTitle
                  title={`Séquence ${seq}`}
                  sub={`${entered} classe${entered > 1 ? 's' : ''} sur ${o.classes.length} saisie${entered > 1 ? 's' : ''}`}
                />
                {o.classes.length ? (
                  o.classes.map((c) => (
                    <ResultRow
                      key={c.cls.id}
                      item={c}
                      result={c.results[seq]}
                      closed={closed}
                      onEdit={() => setEditing(c.cls.id)}
                    />
                  ))
                ) : (
                  <EmptyState
                    title="Aucune classe pour l’instant"
                    text="Votre chef de département vous affectera vos classes."
                  />
                )}
              </Card>
              {edit ? (
                <ResultSheet
                  cls={edit.cls}
                  sequence={seq}
                  existing={edit.results[seq]}
                  onClose={() => setEditing(null)}
                />
              ) : null}
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
