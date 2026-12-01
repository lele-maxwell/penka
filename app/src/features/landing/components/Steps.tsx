import { View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText, Card } from '@/components/ui';
import { colors, radius } from '@/theme';

const STEPS: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Le chef de département s’inscrit',
    text: 'Il crée son compte avec son adresse e-mail.',
    icon: 'mail',
  },
  {
    title: 'Il crée son département',
    text: 'Établissement, ville et matière. Les fiches nationales de la matière sont chargées.',
    icon: 'building',
  },
  {
    title: 'Il invite ses enseignants',
    text: 'Chaque enseignant reçoit un lien, choisit son mot de passe et retrouve ses classes.',
    icon: 'users',
  },
];

export function Steps() {
  return (
    <View style={{ gap: 16 }}>
      <AppText variant="h2" accessibilityRole="header">
        Démarrer en trois étapes
      </AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
        {STEPS.map((s, i) => (
          <Card key={s.title} style={{ flexGrow: 1, flexBasis: 260 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: radius.md,
                  backgroundColor: colors.light,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name={s.icon} size={18} color={colors.navy} />
              </View>
              <AppText variant="number" color={colors.border}>{`0${i + 1}`}</AppText>
            </View>
            <AppText variant="h3" style={{ marginTop: 14, fontSize: 16 }}>
              {s.title}
            </AppText>
            <AppText style={{ marginTop: 6 }}>{s.text}</AppText>
          </Card>
        ))}
      </View>
    </View>
  );
}
