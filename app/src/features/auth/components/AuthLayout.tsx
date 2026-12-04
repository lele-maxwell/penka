// Frame for the sign-up, invitation and department pages (prototype "AuthFrame"):
// navy band with the logo and a back button, white card overlapping it.
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Logo } from '@/components/brand/Logo';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors, ds } from '@/theme';

type Props = {
  title: string;
  /** Last word(s) of the title, shown in steel blue (e.g. "département"). */
  accent?: string;
  sub?: string;
  children: ReactNode;
  footer?: ReactNode;
  back?: { label: string; href: string };
  /** Content above the title (e.g. the step bar). */
  top?: ReactNode;
};

export function AuthLayout({
  title,
  accent,
  sub,
  children,
  footer,
  back = { label: 'Accueil', href: '/' },
  top,
}: Props) {
  const router = useRouter();
  const { isPhone } = useBreakpoint();
  const mid = !isPhone;
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.navy }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={{ backgroundColor: colors.background }}
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            {...ds({ inkBg: '1' })}
            style={{
              backgroundColor: colors.navy,
              paddingHorizontal: mid ? 32 : 16,
              paddingTop: 16,
              paddingBottom: 96,
            }}
          >
            <View
              style={{
                maxWidth: 1100,
                width: '100%',
                alignSelf: 'center',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Pressable
                accessibilityRole="link"
                accessibilityLabel="Accueil"
                onPress={() => router.replace('/')}
              >
                <Logo size={34} onNavy />
              </Pressable>
              <Pressable
                {...ds({ press: '1' })}
                accessibilityRole="link"
                onPress={() => router.replace(back.href as never)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  paddingHorizontal: 12,
                  height: 36,
                  borderRadius: 999,
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.18)',
                }}
              >
                <Icon name="arrowLeft" size={14} color={colors.white} />
                <AppText weight="semibold" color={colors.white} style={{ fontSize: 12.5 }}>
                  {back.label}
                </AppText>
              </Pressable>
            </View>
          </View>
          <View
            {...anim('up', 1)}
            style={{
              marginTop: -72,
              marginBottom: 40,
              marginHorizontal: mid ? 32 : 12,
              width: mid ? 560 : undefined,
              maxWidth: mid ? '100%' : undefined,
              alignSelf: mid ? 'center' : 'stretch',
              backgroundColor: colors.white,
              borderRadius: 22,
              borderWidth: 1,
              borderColor: colors.border,
              padding: mid ? 32 : 20,
            }}
          >
            {top}
            {title ? (
              <AppText
                weight="extrabold"
                accessibilityRole="header"
                color={colors.text}
                style={{ fontSize: 26, lineHeight: 32, letterSpacing: -0.8 }}
              >
                {title}
                {accent ? (
                  <AppText weight="extrabold" color={colors.accent} style={{ fontSize: 30 }}>
                    {` ${accent}`}
                  </AppText>
                ) : null}
              </AppText>
            ) : null}
            {sub ? (
              <AppText color={colors.muted} style={{ marginTop: 6 }}>
                {sub}
              </AppText>
            ) : null}
            <View style={{ gap: 14, marginTop: title ? 14 : 0 }}>{children}</View>
            {footer ? (
              <View style={{ marginTop: 22, paddingTop: 18, borderTopWidth: 1, borderColor: colors.border }}>
                {footer}
              </View>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
