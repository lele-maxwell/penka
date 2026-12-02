// One bar split between boys and girls (number of students).
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { anim, colors } from '@/theme';

export function SplitBar({ boys, girls }: { boys: number; girls: number }) {
  const t = boys + girls || 1;
  const part = (label: string, n: number, color: string) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: color }} />
      <AppText variant="small">
        {`${label} `}
        <AppText mono weight="bold" color={colors.text} style={{ fontSize: 12 }}>{`${n}`}</AppText>
        {` · ${Math.round((n / t) * 100)}%`}
      </AppText>
    </View>
  );
  return (
    <View>
      <View
        {...anim('barx')}
        style={{ flexDirection: 'row', height: 12, borderRadius: 999, overflow: 'hidden', gap: 2 }}
      >
        <View style={{ flex: boys / t, backgroundColor: colors.boys }} />
        <View style={{ flex: girls / t, backgroundColor: colors.girls }} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        {part('Garçons', boys, colors.boys)}
        {part('Filles', girls, colors.girls)}
      </View>
    </View>
  );
}
