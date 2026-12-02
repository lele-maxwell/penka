// Detailed table of every class for one séquence. Scrolls sideways on phones.
import { ScrollView, View } from 'react-native';

import { AppText, Badge, Card, SectionTitle } from '@/components/ui';
import { rateTone, summarize } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

const COLS = [
  { label: 'Classe', w: 130 },
  { label: 'Enseignant', w: 150 },
  { label: 'Évalués', w: 70 },
  { label: '≥ 10', w: 60 },
  { label: 'Garçons', w: 70 },
  { label: 'Filles', w: 70 },
  { label: 'Total', w: 80 },
  { label: 'Moyenne', w: 76 },
  { label: 'Progression', w: 120 },
];

export function ClassTable({ classes, sequence }: { classes: ClassOverview[]; sequence: number }) {
  return (
    <Card>
      <SectionTitle title={`Détail par classe · séquence ${sequence}`} />
      <ScrollView horizontal>
        <View>
          <View style={{ flexDirection: 'row', paddingBottom: 8 }}>
            {COLS.map((c) => (
              <AppText key={c.label} variant="label" style={{ width: c.w }}>
                {c.label}
              </AppText>
            ))}
          </View>
          {classes.map((c) => {
            const r = c.results[sequence];
            const s = r ? summarize([r]) : null;
            const cells = [
              c.cls.name,
              c.teacher?.fullName ?? '—',
              s ? String(s.evaluated) : '—',
              s ? String(s.passed) : '—',
              s ? `${s.rateBoys} %` : '—',
              s ? `${s.rateGirls} %` : '—',
            ];
            return (
              <View
                key={c.cls.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  minHeight: 44,
                  borderTopWidth: 1,
                  borderColor: colors.border,
                }}
              >
                {cells.map((v, i) => (
                  <AppText
                    key={i}
                    style={{ width: COLS[i].w }}
                    weight={i === 0 ? 'bold' : 'regular'}
                    color={i === 0 ? colors.text : undefined}
                    numberOfLines={1}
                  >
                    {v}
                  </AppText>
                ))}
                <View style={{ width: COLS[6].w }}>
                  {s ? (
                    <Badge label={`${s.rate} %`} tone={rateTone(s.rate)} />
                  ) : (
                    <Badge label="À saisir" tone="grey" />
                  )}
                </View>
                <AppText style={{ width: COLS[7].w }}>
                  {r?.average != null ? String(r.average).replace('.', ',') : '—'}
                </AppText>
                <View style={{ width: COLS[8].w }}>
                  <Badge label={c.progress.status.label} tone={c.progress.status.tone} />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </Card>
  );
}
