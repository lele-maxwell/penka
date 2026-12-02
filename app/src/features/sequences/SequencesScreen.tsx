// "/enseignant/sequences" (Résultats): analysis of each séquence, and entry of the class counts.
import { useState } from 'react';
import { View } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { Icon } from '@/components/icons/Icon';
import { Screen } from '@/components/layout';
import { AppText, Card, Chips, EmptyState, Row, Tabs } from '@/components/ui';
import { SEQUENCES } from '@/domain/school-year';
import { colors } from '@/theme';

import { useClassOverview } from '../classes/hooks/useClassOverview';

import { EntryCard } from './components/EntryCard';
import { ResultsAnalysis } from './components/ResultsAnalysis';

type Mode = 'analyse' | 'saisie';

export function SequencesScreen() {
  const query = useClassOverview({ mine: true });
  const [picked, setPicked] = useState<number | null>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const o = query.data;
  const seq = picked ?? o?.currentSequence ?? 1;
  const missing = o ? o.classes.filter((c) => !c.results[seq]).length : 0;
  // Open on "Saisie" while results of the current séquence are missing.
  const view: Mode = mode ?? (o && missing && !o.closed.has(seq) ? 'saisie' : 'analyse');

  return (
    <Screen
      title="Résultats"
      sub="Effectifs par classe uniquement. Aucun nom ni note d’élève."
      actions={
        <Tabs<Mode>
          tabs={[
            { key: 'analyse', label: 'Analyse' },
            { key: 'saisie', label: `Saisie${missing ? ` (${missing})` : ''}` },
          ]}
          value={view}
          onChange={setMode}
        />
      }
    >
      <QueryGate query={query}>
        {(ov) => {
          if (!ov.classes.length) {
            return (
              <Card>
                <EmptyState
                  title="Aucune classe pour l’instant"
                  text="Votre chef de département vous affectera vos classes."
                />
              </Card>
            );
          }
          const closed = ov.closed.has(seq);
          return (
            <>
              <Chips
                items={SEQUENCES.filter((s) => s <= ov.currentSequence).map((s) => ({
                  key: String(s),
                  label: `Séquence ${s}${ov.closed.has(s) ? ' · clôturée' : ''}`,
                }))}
                value={String(seq)}
                onChange={(k) => setPicked(Number(k))}
              />
              {view === 'analyse' ? (
                <ResultsAnalysis classes={ov.classes} sequence={seq} />
              ) : (
                <>
                  {closed ? (
                    <InfoCard tone="amber" icon="lock">
                      {`Séquence ${seq} clôturée par le chef de département. Les résultats sont en lecture seule. Demandez-lui de la rouvrir pour corriger un chiffre.`}
                    </InfoCard>
                  ) : null}
                  <InfoCard tone="blue" icon="shield">
                    {`Séquence ${seq} · Saisissez 4 nombres par classe. Les totaux, les taux et les synthèses sont calculés par Penka. Les incohérences sont signalées avant l’envoi.`}
                  </InfoCard>
                  <Row>
                    {ov.classes.map((c, k) => (
                      <EntryCard
                        key={`${c.cls.id}-${seq}-${c.results[seq]?.updatedAt ?? ''}`}
                        cls={c.cls}
                        sequence={seq}
                        existing={c.results[seq]}
                        closed={closed}
                        i={Math.min(10, k + 3)}
                      />
                    ))}
                  </Row>
                </>
              )}
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}

function InfoCard({
  tone,
  icon,
  children,
}: {
  tone: 'amber' | 'blue';
  icon: 'lock' | 'shield';
  children: string;
}) {
  const fg = tone === 'amber' ? colors.amber : colors.navy;
  return (
    <Card
      i={2}
      style={{
        backgroundColor: tone === 'amber' ? colors.amberBg : colors.light,
        borderColor: tone === 'amber' ? '#EED9AE' : colors.light2,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <Icon name={icon} color={fg} />
        <AppText color={fg} style={{ flex: 1 }}>
          {children}
        </AppText>
      </View>
    </Card>
  );
}
