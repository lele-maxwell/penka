// Shows loading or error states, and the children only once the data is there.
import type { ReactNode } from 'react';

import { ErrorState, LoadingState } from '@/components/ui/States';

type Props<T> = {
  query: { data: T | undefined; loading: boolean; error: string | null; reload: () => void };
  children: (data: T) => ReactNode;
};

export function QueryGate<T>({ query, children }: Props<T>) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  if (query.error) return <ErrorState message={query.error} onRetry={query.reload} />;
  return <LoadingState />;
}
