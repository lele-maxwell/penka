// Loads data for a screen: { data, loading, error, reload }.
// `key` names the data (e.g. "classes:d-1"); pass null to wait (for example until a department is chosen).
// The fetcher must depend only on what the key says: the key is what decides when to load again.
import { useCallback, useEffect, useSyncExternalStore } from 'react';

import { queryBus } from './queryBus';

export type Query<T> = { data: T | undefined; loading: boolean; error: string | null; reload: () => void };

export function useQuery<T>(key: string | null, fetcher: () => Promise<T>): Query<T> {
  const entry = useSyncExternalStore(
    queryBus.subscribe,
    () => queryBus.read(key),
    () => queryBus.read(key),
  );

  useEffect(() => {
    if (key) queryBus.ensure(key, fetcher);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const reload = useCallback(() => {
    if (key) queryBus.reload(key);
  }, [key]);

  const waiting = key !== null && entry.data === undefined && entry.error === null;
  return { data: entry.data as T | undefined, loading: entry.loading || waiting, error: entry.error, reload };
}
