import { useWindowDimensions } from 'react-native';

import { breakpoints } from '@/theme';

// Which layout to use: phone first, then tablet and desktop (sidebar on desktop).
export function useBreakpoint() {
  const { width } = useWindowDimensions();
  return {
    width,
    isPhone: width < breakpoints.tablet,
    isTablet: width >= breakpoints.tablet && width < breakpoints.desktop,
    isDesktop: width >= breakpoints.desktop,
  };
}
