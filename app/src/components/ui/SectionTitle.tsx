import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from './AppText';

type Props = { title: string; sub?: string; right?: ReactNode };

export function SectionTitle({ title, sub, right }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
      <View style={{ flex: 1 }}>
        <AppText variant="h3" accessibilityRole="header">
          {title}
        </AppText>
        {sub ? <AppText variant="small">{sub}</AppText> : null}
      </View>
      {right}
    </View>
  );
}
