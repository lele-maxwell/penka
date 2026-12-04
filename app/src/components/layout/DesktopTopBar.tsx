// White bar above the page on computers: the department selector on the left, the connection icon
// at the far right (the page has its own title).
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { colors, ds } from '@/theme';

import { ConnectionIcon } from './ConnectionIcon';

export function DesktopTopBar({ selector }: { selector: ReactNode }) {
  return (
    <View
      {...ds({ blur: '1' })}
      style={{
        height: 64,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 28,
        borderBottomWidth: 1,
        borderColor: colors.border,
        backgroundColor: 'rgba(255,255,255,0.92)',
        zIndex: 20,
      }}
    >
      {selector}
      <View style={{ flex: 1 }} />
      <ConnectionIcon />
    </View>
  );
}
