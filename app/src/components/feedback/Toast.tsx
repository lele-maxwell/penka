// Short confirmation messages ("Enregistré") shown at the bottom of the screen.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { colors, radius, shadows } from '@/theme';

type ToastApi = { show: (text: string) => void };

const ToastContext = createContext<ToastApi>({ show: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [text, setText] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((t: string) => {
    if (timer.current) clearTimeout(timer.current);
    setText(t);
    timer.current = setTimeout(() => setText(null), 3200);
  }, []);

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {text ? (
        <View
          pointerEvents="none"
          style={{ position: 'absolute', left: 16, right: 16, bottom: 24, alignItems: 'center' }}
        >
          <View
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={[
              {
                backgroundColor: colors.navy,
                borderRadius: radius.pill,
                paddingHorizontal: 18,
                paddingVertical: 12,
                maxWidth: 520,
              },
              shadows.raised,
            ]}
          >
            <AppText weight="semibold" color={colors.white} align="center">
              {text}
            </AppText>
          </View>
        </View>
      ) : null}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
