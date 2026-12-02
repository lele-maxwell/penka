// Last sign-up screen: the department exists, what happened, and the button to the dashboard.
import { View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText, Button } from '@/components/ui';
import { anim, colors, ds } from '@/theme';

type Props = { title: string; invites: number; onOpen: () => void };

export function SignupDone({ title, invites, onOpen }: Props) {
  const lines: [IconName, string][] = [
    ['book', 'Fiches de progression nationales de la matière chargées'],
    [
      'send',
      invites
        ? `${invites} invitation${invites > 1 ? 's' : ''} préparée${invites > 1 ? 's' : ''}`
        : 'Aucune invitation pour l’instant',
    ],
    ['shield', 'Vos données ne sont visibles que dans ce département'],
  ];
  return (
    <View {...anim('fade')}>
      <View style={{ alignItems: 'center' }}>
        <View
          {...ds({ a: 'pop' })}
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: colors.greenBg,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="check" size={26} color={colors.green} />
        </View>
        <AppText
          weight="extrabold"
          accessibilityRole="header"
          color={colors.text}
          align="center"
          style={{ fontSize: 26, lineHeight: 32, marginTop: 16 }}
        >
          Département créé
        </AppText>
        <AppText color={colors.muted} align="center" style={{ marginTop: 6 }}>
          {title}
        </AppText>
      </View>
      <View style={{ marginTop: 22, gap: 10 }}>
        {lines.map(([icon, t]) => (
          <View
            key={t}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              padding: 12,
              borderRadius: 14,
              backgroundColor: colors.background,
            }}
          >
            <Icon name={icon} size={17} color={colors.navy} />
            <AppText color={colors.textSoft} style={{ fontSize: 13.5, flex: 1 }}>
              {t}
            </AppText>
          </View>
        ))}
      </View>
      <AppText variant="small" style={{ marginTop: 16 }}>
        Ensuite : ajoutez vos classes dans « Enseignants et classes », puis attribuez-les aux enseignants.
      </AppText>
      <Button
        label="Ouvrir mon tableau de bord"
        big
        full
        icon="arrowRight"
        onPress={onOpen}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}
