// Segmented tabs (e.g. "Enseignants / Classes"): grey track, the chosen tab is a white raised pill.
// They wrap on phones (no sideways scrolling).
import { Pressable, View } from 'react-native';

import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds, shadows } from '@/theme';

import { AppText } from './AppText';

export type TabItem<K extends string> = { key: K; label: string };

type Props<K extends string> = { tabs: TabItem<K>[]; value: K; onChange: (k: K) => void };

export function Tabs<K extends string>({ tabs, value, onChange }: Props<K>) {
  const { isPhone } = useBreakpoint();
  const track = (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 2,
        alignSelf: isPhone ? 'stretch' : 'flex-start',
        backgroundColor: colors.mutedBg,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 10,
        padding: 3,
      }}
    >
      {tabs.map((t) => {
        const on = t.key === value;
        return (
          <Pressable
            key={t.key}
            {...ds({ press: '1' })}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(t.key)}
            style={[
              { paddingHorizontal: 13, paddingVertical: isPhone ? 10 : 7, borderRadius: 8 },
              isPhone ? { flexGrow: 1, alignItems: 'center' } : null,
              on ? [{ backgroundColor: colors.white }, shadows.card] : null,
            ]}
          >
            <AppText
              weight={on ? 'bold' : 'medium'}
              color={on ? colors.text : colors.muted}
              style={{ fontSize: 13 }}
            >
              {t.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
  // Phones: the tabs wrap onto a second line instead of scrolling sideways.
  return track;
}
