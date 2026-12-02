// Short confirmation messages ("Enregistré") shown at the bottom of the screen.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

type ToastApi = { show: (text: string) => void };

const ToastContext = createContext<ToastApi>({ show: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [text, setText] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { isDesktop } = useBreakpoint();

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
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: isDesktop ? 28 : 92,
            alignItems: 'center',
            zIndex: 50,
          }}
        >
          <View
            key={text}
            {...ds({ a: 'toast' })}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              backgroundColor: colors.navy,
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              maxWidth: 520,
              shadowColor: '#0B1A33',
              shadowOpacity: 0.25,
              shadowRadius: 24,
              shadowOffset: { width: 0, height: 10 },
            }}
          >
            <View
              {...ds({ pulse: '1' })}
              style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.pale }}
            />
            <AppText weight="semibold" color={colors.white} style={{ fontSize: 13.5 }}>
              {text}
            </AppText>
          </View>
        </View>
      ) : null}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
