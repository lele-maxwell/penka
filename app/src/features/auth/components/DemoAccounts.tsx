// Only with the mock API: one tap fills a demo account.
import { Pressable, View } from 'react-native';

import { isMockApi } from '@/api';
import { DEMO_PASSWORD } from '@/api/mock';
import { AppText } from '@/components/ui';
import { colors, radius } from '@/theme';

const ACCOUNTS = [
  { email: 'hod@penka.demo', label: 'Chef de département', sub: 'NGUEMO Paul · 2 départements' },
  { email: 'enseignant@penka.demo', label: 'Enseignante', sub: 'TCHOUA Brigitte' },
];

export function DemoAccounts({ onPick }: { onPick: (email: string, password: string) => void }) {
  if (!isMockApi) return null;
  return (
    <View style={{ gap: 8, paddingTop: 14, borderTopWidth: 1, borderColor: colors.border }}>
      <AppText variant="label">Comptes de démonstration</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {ACCOUNTS.map((a) => (
          <Pressable
            key={a.email}
            accessibilityRole="button"
            onPress={() => onPick(a.email, DEMO_PASSWORD)}
            style={{
              flexGrow: 1,
              flexBasis: 160,
              padding: 12,
              borderRadius: radius.md,
              backgroundColor: colors.light,
            }}
          >
            <AppText weight="bold" color={colors.navy}>
              {a.label}
            </AppText>
            <AppText variant="small">{a.sub}</AppText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
