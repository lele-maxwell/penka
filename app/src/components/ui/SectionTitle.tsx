// Title of a card: optional small blue line above, title, grey line below, actions on the right.
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { colors } from '@/theme';

import { AppText } from './AppText';

type Props = { title: string; sub?: string; right?: ReactNode; eyebrow?: string };

export function SectionTitle({ title, sub, right, eyebrow }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 10,
        marginBottom: 14,
      }}
    >
      <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 180, minWidth: 0 }}>
        {eyebrow ? (
          <AppText variant="label" color={colors.accent} style={{ marginBottom: 4 }}>
            {eyebrow}
          </AppText>
        ) : null}
        <AppText variant="h3" accessibilityRole="header" style={{ fontSize: 16.5, lineHeight: 22 }}>
          {title}
        </AppText>
        {sub ? (
          <AppText variant="small" style={{ marginTop: 3 }}>
            {sub}
          </AppText>
        ) : null}
      </View>
      {right}
    </View>
  );
}
