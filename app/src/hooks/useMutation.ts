// Saves something, then refreshes the data that changed: { run, saving, error }.
// `run` returns the result, or undefined when it failed (the error is then in `error`).
import { useCallback, useState } from 'react';

import { errorMessage } from '@/api/errors';

import { queryBus } from './queryBus';

export function useMutation<A extends unknown[], R>(
  fn: (...args: A) => Promise<R>,
  invalidate: string[] = [],
) {
  const keys = invalidate.join('|');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (...args: A): Promise<R | undefined> => {
      setSaving(true);
      setError(null);
      try {
        const result = await fn(...args);
        keys.split('|').forEach((p) => p && queryBus.invalidate(p));
        return result;
      } catch (e) {
        setError(errorMessage(e));
        return undefined;
      } finally {
        setSaving(false);
      }
    },
    [fn, keys],
  );

  return { run, saving, error, clearError: () => setError(null) };
}
