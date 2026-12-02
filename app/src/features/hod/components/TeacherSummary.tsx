// One line per teacher: classes, results entered for the current séquence, classes late.
import { View } from 'react-native';

import type { Member } from '@/api';
import { AppText, Avatar, Badge, Card, SectionTitle } from '@/components/ui';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

type Props = { members: Member[]; classes: ClassOverview[]; sequence: number };

export function TeacherSummary({ members, classes, sequence }: Props) {
  const rows = members
    .map((m) => {
      const own = classes.filter((c) => c.cls.teacherId === m.id);
      return {
        m,
        own,
        entered: own.filter((c) => c.results[sequence]).length,
        late: own.filter((c) => c.progress.status.key === 'late').length,
      };
    })
    .filter((r) => r.own.length > 0);
  return (
    <Card>
      <SectionTitle title="Enseignants" sub={`Saisies de la séquence ${sequence}`} />
      {rows.map(({ m, own, entered, late }) => (
        <View
          key={m.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingVertical: 10,
            borderTopWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Avatar name={m.fullName} size={32} />
          <View style={{ flex: 1 }}>
            <AppText weight="semibold" color={colors.text}>
              {m.fullName}
            </AppText>
            <AppText variant="small">{`${own.length} classe${own.length > 1 ? 's' : ''}${late ? ` · ${late} en retard` : ''}`}</AppText>
          </View>
          <Badge label={`${entered}/${own.length}`} tone={entered === own.length ? 'green' : 'amber'} />
        </View>
      ))}
    </Card>
  );
}
