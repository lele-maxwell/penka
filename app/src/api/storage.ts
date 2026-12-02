// Small key/value storage. Browser storage on the web; memory only elsewhere for now
// (phones will use expo-secure-store / SQLite when offline support arrives).
const memory = new Map<string, string>();

function browser(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

export const storage = {
  get(key: string): string | null {
    try {
      return browser()?.getItem(key) ?? memory.get(key) ?? null;
    } catch {
      return memory.get(key) ?? null;
    }
  },
  set(key: string, value: string | null) {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
    try {
      if (value === null) browser()?.removeItem(key);
      else browser()?.setItem(key, value);
    } catch {
      // Private browsing, full or blocked storage: memory copy is enough for this tab.
    }
  },
};
