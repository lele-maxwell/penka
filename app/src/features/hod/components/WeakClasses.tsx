// "Classes en difficulté": under 30 % this séquence, with the change since the previous one.
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText, Badge, Card, SectionTitle } from '@/components/ui';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { rateOf } from '../../teacher/components/format';

export function WeakClasses({ classes, sequence: s }: { classes: ClassOverview[]; sequence: number }) {
  const router = useRouter();
  const weak = classes
    .map((c) => ({ c, r: rateOf(c.results[s]), p: rateOf(c.results[s - 1]) }))
    .filter((x) => x.r && x.r.rate < 30)
    .sort((a, b) => a.r!.rate - b.r!.rate);
  return (
    <Card i={6} style={{ flex: 1 }}>
      <SectionTitle
        title="Classes en difficulté"
        sub={`Taux de réussite sous 30 % · Séq. ${s}`}
        right={
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/hod/analyses?vue=resultats' as never)}
          >
            <AppText weight="bold" color={colors.navy} style={{ fontSize: 13 }}>
              Tout voir
            </AppText>
          </Pressable>
        }
      />
      {weak.length === 0 ? <AppText>Aucune classe sous 30 %.</AppText> : null}
      {weak.map(({ c, r, p }) => {
        const d = p ? r!.rate - p.rate : null;
        return (
          <View
            key={c.cls.id}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 10,
              borderTopWidth: 1,
              borderColor: '#EEF2F7',
              gap: 10,
            }}
          >
            <View style={{ flex: 1 }}>
              <AppText weight="bold" color={colors.text}>
                {c.cls.name}
              </AppText>
              <AppText variant="small">{c.teacher?.fullName ?? '—'}</AppText>
            </View>
            {d !== null ? (
              <AppText variant="small" weight="bold" color={d >= 0 ? colors.green : colors.red}>
                {`${d >= 0 ? '▲' : '▼'} ${Math.abs(d)} pts`}
              </AppText>
            ) : null}
            <Badge label={`${r!.rate} %`} tone="red" />
          </View>
        );
      })}
    </Card>
  );
}
