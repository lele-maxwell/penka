// "Clôture des séquences": a closed séquence refuses new or changed results (offline-sync rule).
import { Pressable, View } from 'react-native';

import type { SequencePeriod } from '@/api';
import { useToast } from '@/components/feedback/Toast';
import { Icon } from '@/components/icons/Icon';
import { AppText, Card, Notice, Row, SectionTitle } from '@/components/ui';
import { colors, ds } from '@/theme';

import { useSequenceActions } from '../hooks/useManagement';

const date = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : '';

export function SequencesTab({ periods, current }: { periods: SequencePeriod[]; current: number }) {
  const action = useSequenceActions();
  const toast = useToast();
  return (
    <Card i={3}>
      <SectionTitle
        title="Clôture des séquences"
        sub="Une séquence clôturée n’accepte plus de modification des enseignants. Les changements envoyés en retard sont refusés."
      />
      {action.error ? <Notice tone="error">{action.error}</Notice> : null}
      <Row gap={10}>
        {periods.map((p) => {
          const future = p.sequence > current;
          const closed = p.closed;
          return (
            <View
              key={p.sequence}
              style={{
                flexGrow: 1,
                flexBasis: 150,
                borderWidth: 1,
                borderColor: closed ? '#EED9AE' : colors.border,
                backgroundColor: closed ? colors.amberBg : future ? colors.background : colors.white,
                borderRadius: 14,
                padding: 12,
                opacity: future ? 0.6 : 1,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Icon
                  name={closed ? 'lock' : 'unlock'}
                  size={14}
                  color={closed ? colors.amber : future ? colors.muted : colors.green}
                />
                <AppText
                  weight="bold"
                  color={colors.text}
                  style={{ fontSize: 13.5 }}
                >{`Séquence ${p.sequence}`}</AppText>
              </View>
              <AppText color={closed ? colors.amber : colors.muted} style={{ fontSize: 12, marginTop: 3 }}>
                {future
                  ? 'À venir'
                  : closed
                    ? `Clôturée le ${date(p.closedAt)}`
                    : p.sequence === current
                      ? 'En cours · ouverte à la saisie'
                      : 'Ouverte à la saisie'}
              </AppText>
              {!future ? (
                <Pressable
                  {...ds({ press: '1' })}
                  accessibilityRole="button"
                  disabled={action.saving}
                  onPress={async () => {
                    if (await action.run(p.sequence, !closed))
                      toast.show(
                        closed
                          ? `Séquence ${p.sequence} rouverte. Les enseignants peuvent corriger.`
                          : `Séquence ${p.sequence} clôturée. Les saisies sont verrouillées.`,
                      );
                  }}
                  style={{
                    marginTop: 10,
                    alignSelf: 'flex-start',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    paddingHorizontal: 11,
                    paddingVertical: 6,
                    borderRadius: 999,
                    borderWidth: 1,
                    borderColor: colors.border,
                    backgroundColor: colors.white,
                  }}
                >
                  <Icon name={closed ? 'unlock' : 'lock'} size={13} color={colors.navy} />
                  <AppText weight="bold" color={colors.navy} style={{ fontSize: 12 }}>
                    {closed ? 'Rouvrir' : 'Clôturer'}
                  </AppText>
                </Pressable>
              ) : null}
            </View>
          );
        })}
      </Row>
    </Card>
  );
}
