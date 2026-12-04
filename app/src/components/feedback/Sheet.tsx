// A panel that slides over the screen for a short form (add a class, invite a teacher…).
import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds, shadows } from '@/theme';

type Props = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  primary?: { label: string; onPress: () => void; loading?: boolean; disabled?: boolean };
};

export function Sheet({ visible, title, onClose, children, primary }: Props) {
  const { isPhone } = useBreakpoint();
  return (
    <Modal visible={visible} transparent animationType={isPhone ? 'slide' : 'fade'} onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(17,27,49,0.45)',
          justifyContent: isPhone ? 'flex-end' : 'center',
          alignItems: 'center',
        }}
      >
        <Pressable accessibilityLabel="Fermer" onPress={onClose} style={{ position: 'absolute', inset: 0 }} />
        <View
          {...ds({ a: 'toast' })}
          accessibilityViewIsModal
          style={[
            {
              width: '100%',
              maxWidth: 560,
              maxHeight: '92%',
              backgroundColor: colors.white,
              borderTopLeftRadius: 22,
              borderTopRightRadius: 22,
              borderBottomLeftRadius: isPhone ? 0 : 22,
              borderBottomRightRadius: isPhone ? 0 : 22,
              borderWidth: 1,
              borderColor: colors.border,
            },
            shadows.raised,
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 22, paddingBottom: 8 }}>
            <AppText
              weight="extrabold"
              color={colors.text}
              style={{ flex: 1, fontSize: 20, lineHeight: 26, letterSpacing: -0.4 }}
              accessibilityRole="header"
            >
              {title}
            </AppText>
            <Pressable accessibilityRole="button" accessibilityLabel="Fermer" onPress={onClose} hitSlop={12}>
              <Icon name="close" color={colors.muted} />
            </Pressable>
          </View>
          <ScrollView
            contentContainerStyle={{ padding: 20, paddingTop: 8, gap: 14 }}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
          {primary ? (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                gap: 10,
                padding: 16,
                borderTopWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Button label="Annuler" kind="outline" onPress={onClose} />
              <Button
                label={primary.label}
                onPress={primary.onPress}
                loading={primary.loading}
                disabled={primary.disabled}
              />
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}
