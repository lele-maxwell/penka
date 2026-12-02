import { View } from 'react-native';

import type { Department } from '@/api';
import { AppText, Card } from '@/components/ui';
import { colors } from '@/theme';

export function ReportHeader({ department, sequence }: { department: Department; sequence: number }) {
  return (
    <Card tone="navy" style={{ gap: 6 }}>
      <AppText variant="label" color={colors.onNavySoft}>
        {`${department.schoolName} · ${department.town}`}
      </AppText>
      <AppText variant="h2" color={colors.white}>
        {`Rapport du Conseil d’Enseignement – ${department.subjectName}`}
      </AppText>
      <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
        <AppText color={colors.sidebarText}>{`Séquence ${sequence}`}</AppText>
        <AppText color={colors.sidebarText}>{`Année scolaire ${department.schoolYear}`}</AppText>
      </View>
    </Card>
  );
}
