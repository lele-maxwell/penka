import { useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';

// Charts draw at the width of their box, measured once it is on screen.
export function useChartWidth(initial = 320): [number, (e: LayoutChangeEvent) => void] {
  const [width, setWidth] = useState(initial);
  const onLayout = (e: LayoutChangeEvent) => {
    const w = Math.round(e.nativeEvent.layout.width);
    if (w > 0 && Math.abs(w - width) > 1) setWidth(w);
  };
  return [width, onLayout];
}
