// A key number on a dashboard: label, big value, small hint.
import { View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { colors, radius } from '@/theme';

import { AppText } from './AppText';
import { Card } from './Card';

type Props = {
  label: string;
  value: string | number;
  unit?: string;
  hint?: string;
  icon?: IconName;
  color?: string;
};

export function StatCard({ label, value, unit, hint, icon, color = colors.text }: Props) {
  return (
    <Card pad={16} style={{ flexGrow: 1, flexBasis: 150, minWidth: 140 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {icon ? (
          <View
            style={{
              width: 28,
              height: 28,
              borderRadius: radius.sm,
              backgroundColor: colors.light,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name={icon} size={15} color={colors.accent} />
          </View>
        ) : null}
        <AppText variant="label" style={{ flex: 1 }} numberOfLines={2}>
          {label}
        </AppText>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 3, marginTop: 10 }}>
        <AppText variant="number" color={color}>
          {value}
        </AppText>
        {unit ? (
          <AppText weight="bold" color={colors.muted}>
            {unit}
          </AppText>
        ) : null}
      </View>
      {hint ? (
        <AppText variant="small" style={{ marginTop: 4 }}>
          {hint}
        </AppText>
      ) : null}
    </Card>
  );
}
