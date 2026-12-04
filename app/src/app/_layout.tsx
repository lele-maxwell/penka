// Root of the app: loads the font and wraps every screen with the shared providers.
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/plus-jakarta-sans';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ToastProvider } from '@/components/feedback/Toast';
import { SessionProvider } from '@/features/auth/SessionProvider';
import { DepartmentProvider } from '@/features/departments/DepartmentProvider';
import { installWebStyles } from '@/theme';

installWebStyles();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });
  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <SessionProvider>
        <DepartmentProvider>
          <ToastProvider>
            <Slot />
          </ToastProvider>
        </DepartmentProvider>
      </SessionProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
