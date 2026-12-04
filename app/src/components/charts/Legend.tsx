import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme';

export function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
      {items.map((it) => (
        <View key={it.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View style={{ width: 9, height: 9, borderRadius: 2, backgroundColor: it.color }} />
          <AppText weight="medium" color={colors.muted} style={{ fontSize: 12 }}>
            {it.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}
