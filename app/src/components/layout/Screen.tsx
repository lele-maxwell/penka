// Page body: scrolls, keeps a readable width on big screens, shows the page title and actions.
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useBreakpoint } from '@/hooks/useBreakpoint';

type Props = { title: string; sub?: string; actions?: ReactNode; children: ReactNode; maxWidth?: number };

export function Screen({ title, sub, actions, children, maxWidth = 1180 }: Props) {
  const { isPhone } = useBreakpoint();
  return (
    <ScrollView contentContainerStyle={{ padding: isPhone ? 16 : 28, paddingBottom: 64 }}>
      <View style={{ width: '100%', maxWidth, alignSelf: 'center', gap: 20 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', gap: 12 }}>
          <View style={{ flexGrow: 1, flexBasis: 260 }}>
            <AppText
              variant="h1"
              accessibilityRole="header"
              style={isPhone ? { fontSize: 22, lineHeight: 28 } : null}
            >
              {title}
            </AppText>
            {sub ? <AppText style={{ marginTop: 2 }}>{sub}</AppText> : null}
          </View>
          {actions ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{actions}</View> : null}
        </View>
        {children}
      </View>
    </ScrollView>
  );
}
