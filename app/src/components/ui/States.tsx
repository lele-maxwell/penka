// What a screen shows while loading, on error, or when there is nothing yet.
import { ActivityIndicator, View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { colors } from '@/theme';

import { AppText } from './AppText';
import { Button } from './Button';

export function LoadingState({ label = 'Chargement…' }: { label?: string }) {
  return (
    <View style={{ padding: 40, alignItems: 'center', gap: 12 }}>
      <ActivityIndicator color={colors.navy} />
      <AppText variant="small">{label}</AppText>
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={{ padding: 32, alignItems: 'center', gap: 12 }}>
      <Icon name="alert" size={28} color={colors.red} />
      <AppText align="center">{message}</AppText>
      {onRetry ? <Button label="Réessayer" kind="secondary" small onPress={onRetry} /> : null}
    </View>
  );
}

type EmptyProps = {
  icon?: IconName;
  title: string;
  text?: string;
  action?: { label: string; onPress: () => void };
};

export function EmptyState({ icon = 'layers', title, text, action }: EmptyProps) {
  return (
    <View style={{ padding: 32, alignItems: 'center', gap: 10 }}>
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: colors.light,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={22} color={colors.accent} />
      </View>
      <AppText variant="h3" align="center">
        {title}
      </AppText>
      {text ? <AppText align="center">{text}</AppText> : null}
      {action ? <Button label={action.label} small onPress={action.onPress} /> : null}
    </View>
  );
}
