// A small white panel that floats over the page; tapping outside closes it.
import type { ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';

import { colors, ds, shadows } from '@/theme';

type Props = { onClose: () => void; style: ViewStyle; dim?: boolean; children: ReactNode };

export function Popover({ onClose, style, dim, children }: Props) {
  return (
    <Pressable
      accessibilityLabel="Fermer"
      onPress={onClose}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        zIndex: 50,
        backgroundColor: dim ? 'rgba(19,27,46,0.35)' : 'transparent',
      }}
    >
      <Pressable
        {...ds({ a: 'toast' })}
        onPress={() => {}}
        style={[
          {
            position: 'absolute',
            backgroundColor: colors.white,
            borderRadius: 16,
            padding: 6,
            borderWidth: 1,
            borderColor: colors.border,
          },
          shadows.popover,
          style,
        ]}
      >
        <View>{children}</View>
      </Pressable>
    </Pressable>
  );
}
