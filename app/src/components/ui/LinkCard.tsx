// A wide card that leads to another page: icon, title and text, navy "go" pill on the right.
import { Pressable, View, type PressableStateCallbackType } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import { AppText } from './AppText';

type Props = { title: string; text: string; cta: string; icon: IconName; onPress: () => void; i?: number };
type State = PressableStateCallbackType & { hovered?: boolean };

export function LinkCard({ title, text, cta, icon, onPress, i = 7 }: Props) {
  const { isPhone: n } = useBreakpoint();
  return (
    <Pressable
      {...ds({ press: '1', lift: '1', a: 'up', d: String(i) })}
      accessibilityRole="button"
      onPress={onPress}
      style={({ hovered }: State) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: n ? 12 : 14,
        padding: n ? 16 : 18,
        borderRadius: n ? 16 : 18,
        borderWidth: 1,
        borderColor: hovered ? colors.sky : colors.border,
        backgroundColor: colors.white,
      })}
    >
      <View
        style={{
          width: n ? 40 : 44,
          height: n ? 40 : 44,
          borderRadius: 12,
          backgroundColor: colors.light,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={20} color={colors.accent} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <AppText weight="bold" color={colors.text} style={{ fontSize: n ? 15 : 15.5 }}>
          {title}
        </AppText>
        <AppText
          style={{ fontSize: 13, lineHeight: 18, marginTop: 3 }}
          color={colors.muted}
          numberOfLines={n ? 2 : undefined}
        >
          {text}
        </AppText>
      </View>
      {n ? (
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.navy,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="arrowRight" color={colors.white} size={16} />
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            backgroundColor: colors.navy,
            borderRadius: 999,
            paddingHorizontal: 16,
            paddingVertical: 9,
          }}
        >
          <AppText weight="semibold" color={colors.white} style={{ fontSize: 13.5 }}>
            {cta}
          </AppText>
          <Icon name="arrowRight" color={colors.white} size={15} />
        </View>
      )}
    </Pressable>
  );
}
