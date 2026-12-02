// White bar above the page on computers: only the department selector (the page has its own title).
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { colors, ds } from '@/theme';

export function DesktopTopBar({ selector }: { selector: ReactNode }) {
  return (
    <View
      {...ds({ blur: '1' })}
      style={{
        height: 64,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 28,
        borderBottomWidth: 1,
        borderColor: colors.border,
        backgroundColor: 'rgba(255,255,255,0.92)',
        zIndex: 20,
      }}
    >
      {selector}
    </View>
  );
}
