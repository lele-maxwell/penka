// Small wifi icon in the top bar: green when online, grey crossed-out when offline.
// The label ("En ligne" / "Hors ligne") is read by screen readers and shown as a tooltip on the web.
import { View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { useOnline } from '@/hooks/useOnline';
import { colors } from '@/theme';

export function ConnectionIcon({ onNavy }: { onNavy?: boolean }) {
  const online = useOnline();
  const label = online ? 'En ligne' : 'Hors ligne';
  const on = onNavy ? colors.onlineOnNavy : colors.online;
  const off = onNavy ? colors.sidebarMuted : colors.muted;
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      // `title` gives the web tooltip; React Native on phones ignores it.
      {...({ title: label } as object)}
      style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}
    >
      <Icon name={online ? 'wifi' : 'wifiOff'} size={18} color={online ? on : off} />
    </View>
  );
}
