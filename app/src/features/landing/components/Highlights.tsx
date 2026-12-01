import { View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { colors } from '@/theme';

const ITEMS: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Progression',
    text: 'Chaque leçon cochée face à la fiche de progression nationale.',
    icon: 'route',
  },
  {
    title: 'Résultats par séquence',
    text: 'Effectifs évalués et moyennes ≥ 10, garçons et filles. Aucun nom d’élève.',
    icon: 'chart',
  },
  {
    title: 'Rapport du CE',
    text: 'Rédigé par le système à partir des chiffres, puis relu par le chef de département.',
    icon: 'file',
  },
  {
    title: 'Départements séparés',
    text: 'Chaque département ne voit que ses propres données.',
    icon: 'shield',
  },
];

export function Highlights() {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>
      {ITEMS.map((it) => (
        <View key={it.title} style={{ flexGrow: 1, flexBasis: 220, flexDirection: 'row', gap: 12 }}>
          <Icon name={it.icon} size={20} color={colors.accent} />
          <View style={{ flex: 1 }}>
            <AppText variant="h3">{it.title}</AppText>
            <AppText style={{ marginTop: 4 }}>{it.text}</AppText>
          </View>
        </View>
      ))}
    </View>
  );
}
