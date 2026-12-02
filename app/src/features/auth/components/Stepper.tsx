import { View } from 'react-native';

import { AppText } from '@/components/ui';
import { colors } from '@/theme';

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <View
      style={{ flexDirection: 'row', gap: 6 }}
      accessibilityLabel={`Étape ${current + 1} sur ${steps.length}`}
    >
      {steps.map((s, i) => (
        <View key={s} style={{ flex: 1, gap: 6 }}>
          <View
            style={{
              height: 4,
              borderRadius: 2,
              backgroundColor: i <= current ? colors.navy : colors.border,
            }}
          />
          <AppText
            variant="small"
            weight={i === current ? 'bold' : 'regular'}
            color={i === current ? colors.navy : colors.muted}
          >
            {`${i + 1}. ${s}`}
          </AppText>
        </View>
      ))}
    </View>
  );
}
