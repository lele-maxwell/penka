// Open or close séquences. A closed séquence refuses new or changed results (offline-sync rule).
import { View } from 'react-native';

import type { SequencePeriod } from '@/api';
import { useToast } from '@/components/feedback/Toast';
import { AppText, Badge, Button, Card, Notice } from '@/components/ui';
import { colors } from '@/theme';

import { useSequenceActions } from '../hooks/useManagement';

const date = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : '';

export function SequencesTab({ periods, current }: { periods: SequencePeriod[]; current: number }) {
  const action = useSequenceActions();
  const toast = useToast();
  return (
    <View style={{ gap: 12 }}>
      <Notice>
        Clôturez une séquence quand toutes les classes ont saisi leurs résultats. Les enseignants ne pourront
        plus les modifier.
      </Notice>
      {action.error ? <Notice tone="error">{action.error}</Notice> : null}
      <Card pad={8}>
        {periods.map((p, i) => (
          <View
            key={p.sequence}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              padding: 12,
              borderTopWidth: i ? 1 : 0,
              borderColor: colors.border,
              flexWrap: 'wrap',
            }}
          >
            <View style={{ flexGrow: 1, flexBasis: 160 }}>
              <AppText variant="h3">{`Séquence ${p.sequence}`}</AppText>
              <AppText variant="small">
                {p.closed
                  ? `Clôturée le ${date(p.closedAt)}${p.closedBy ? ` par ${p.closedBy}` : ''}`
                  : p.sequence === current
                    ? 'En cours'
                    : 'Ouverte'}
              </AppText>
            </View>
            <Badge
              label={p.closed ? 'Clôturée' : p.sequence === current ? 'En cours' : 'Ouverte'}
              tone={p.closed ? 'grey' : p.sequence === current ? 'green' : 'navy'}
            />
            <Button
              label={p.closed ? 'Rouvrir' : 'Clôturer'}
              kind={p.closed ? 'secondary' : 'primary'}
              icon={p.closed ? 'unlock' : 'lock'}
              small
              disabled={action.saving}
              onPress={async () => {
                if (await action.run(p.sequence, !p.closed))
                  toast.show(
                    p.closed ? `Séquence ${p.sequence} rouverte.` : `Séquence ${p.sequence} clôturée.`,
                  );
              }}
            />
          </View>
        ))}
      </Card>
    </View>
  );
}
