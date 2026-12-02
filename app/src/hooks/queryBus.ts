// A small shared store for loaded data, keyed by name (e.g. "classes:d-1").
// Screens subscribe through useQuery. After a save, `invalidate('classes:')` reloads every entry
// whose key starts with "classes:", so all screens showing it update.
import { errorMessage } from '@/api/errors';

export type Entry<T = unknown> = { data: T | undefined; loading: boolean; error: string | null };

type Fetcher = () => Promise<unknown>;

const entries = new Map<string, Entry>();
const fetchers = new Map<string, Fetcher>();
const listeners = new Set<() => void>();

const EMPTY: Entry = { data: undefined, loading: false, error: null };

function put(key: string, entry: Entry) {
  entries.set(key, entry);
  listeners.forEach((fn) => fn());
}

async function load(key: string) {
  const fetcher = fetchers.get(key);
  if (!fetcher) return;
  const before = entries.get(key) ?? EMPTY;
  put(key, { ...before, loading: true, error: null });
  try {
    const data = await fetcher();
    if (fetchers.has(key)) put(key, { data, loading: false, error: null });
  } catch (e) {
    put(key, { data: before.data, loading: false, error: errorMessage(e) });
  }
}

export const queryBus = {
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
  },
  read(key: string | null): Entry {
    return (key && entries.get(key)) || EMPTY;
  },
  /** Loads the key once; later calls reuse what is there. */
  ensure(key: string, fetcher: Fetcher) {
    fetchers.set(key, fetcher);
    if (!entries.has(key)) void load(key);
  },
  reload(key: string) {
    void load(key);
  },
  invalidate(prefix: string) {
    for (const key of [...entries.keys()]) if (key.startsWith(prefix)) void load(key);
  },
  clear() {
    entries.clear();
    fetchers.clear();
    listeners.forEach((fn) => fn());
  },
};
