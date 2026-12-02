import { View } from 'react-native';

import type { SequenceResult } from '@/api';
import { AppText, Badge, Button } from '@/components/ui';
import { rateTone, summarize } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

type Props = { item: ClassOverview; result?: SequenceResult; closed: boolean; onEdit: () => void };

export function ResultRow({ item, result, closed, onEdit }: Props) {
  const s = result ? summarize([result]) : null;
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 14,
        borderTopWidth: 1,
        borderColor: colors.border,
        flexWrap: 'wrap',
      }}
    >
      <View style={{ flexGrow: 1, flexBasis: 150 }}>
        <AppText variant="h3">{item.cls.name}</AppText>
        <AppText variant="small">
          {s
            ? `${s.evaluated} évalués · ${s.passed} ≥ 10 · G ${s.rateBoys} % · F ${s.rateGirls} %`
            : `${item.cls.boys + item.cls.girls} élèves`}
        </AppText>
      </View>
      {s ? (
        <Badge label={`${s.rate} %`} tone={rateTone(s.rate)} />
      ) : (
        <Badge label="À saisir" tone="amber" dot />
      )}
      {!closed ? (
        <Button
          label={s ? 'Modifier' : 'Saisir'}
          kind={s ? 'secondary' : 'primary'}
          small
          icon="edit"
          onPress={onEdit}
        />
      ) : null}
    </View>
  );
}
