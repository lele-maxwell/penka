// Whether the browser has a connection (navigator.onLine), updated on "online" / "offline" events.
// Outside the web (or before the page exists) it says online.
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

const read = () => (Platform.OS === 'web' && typeof navigator !== 'undefined' ? navigator.onLine : true);

export function useOnline() {
  const [online, setOnline] = useState(read);
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const update = () => setOnline(read());
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
}
