// Frame for the sign-in, sign-up and invitation pages: navy band with the logo, white card below.
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Logo } from '@/components/brand/Logo';
import { AppText, Card } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors } from '@/theme';

type Props = { title: string; sub?: string; children: ReactNode; footer?: ReactNode; wide?: boolean };

export function AuthLayout({ title, sub, children, footer, wide }: Props) {
  const router = useRouter();
  const { isPhone } = useBreakpoint();
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.navy }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={{ backgroundColor: colors.background }} keyboardShouldPersistTaps="handled">
          <View
            style={{ backgroundColor: colors.navy, paddingHorizontal: 16, paddingTop: 20, paddingBottom: 90 }}
          >
            <View style={{ width: '100%', maxWidth: wide ? 640 : 460, alignSelf: 'center' }}>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel="Accueil"
                onPress={() => router.replace('/')}
              >
                <Logo size={32} onNavy />
              </Pressable>
            </View>
          </View>
          <View style={{ paddingHorizontal: 16, marginTop: -64, paddingBottom: 48 }}>
            <Card
              pad={isPhone ? 20 : 28}
              style={{ width: '100%', maxWidth: wide ? 640 : 460, alignSelf: 'center', gap: 18 }}
            >
              <View style={{ gap: 4 }}>
                <AppText variant="h1" accessibilityRole="header" style={{ fontSize: 24, lineHeight: 30 }}>
                  {title}
                </AppText>
                {sub ? <AppText>{sub}</AppText> : null}
              </View>
              {children}
            </Card>
            {footer ? <View style={{ alignItems: 'center', marginTop: 18 }}>{footer}</View> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
