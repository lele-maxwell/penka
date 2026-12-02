// Page body: scrolls, keeps a readable width on big screens, shows the page title and actions.
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors } from '@/theme';

type Props = {
  title: string;
  sub?: string;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
  maxWidth?: number;
};

export function Screen({ title, sub, eyebrow, actions, children, maxWidth = 1280 }: Props) {
  const { isPhone: n, isDesktop } = useBreakpoint();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingHorizontal: isDesktop ? 28 : 16,
        paddingTop: isDesktop ? 28 : 20,
        paddingBottom: isDesktop ? 56 : 112,
      }}
    >
      <View style={{ width: '100%', maxWidth, alignSelf: 'center' }}>
        <View
          {...anim('up')}
          style={{
            flexDirection: n ? 'column' : 'row',
            flexWrap: n ? 'nowrap' : 'wrap',
            justifyContent: 'space-between',
            alignItems: n ? 'stretch' : 'flex-end',
            gap: n ? 14 : 12,
            marginBottom: n ? 18 : 22,
          }}
        >
          <View style={{ flexShrink: 1 }}>
            {eyebrow ? (
              <AppText variant="label" color={colors.accent} style={{ marginBottom: 6 }}>
                {eyebrow}
              </AppText>
            ) : null}
            <AppText
              weight="extrabold"
              accessibilityRole="header"
              color={colors.text}
              style={{ fontSize: n ? 22 : 26, lineHeight: n ? 28 : 32, letterSpacing: -0.4 }}
            >
              {title}
            </AppText>
            {sub ? (
              <AppText
                color={colors.muted}
                style={[{ marginTop: 4 }, n ? { fontSize: 13.5, lineHeight: 19 } : null]}
              >
                {sub}
              </AppText>
            ) : null}
          </View>
          {actions ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{actions}</View> : null}
        </View>
        <View style={{ gap: n ? 12 : 16 }}>{children}</View>
      </View>
    </ScrollView>
  );
}
