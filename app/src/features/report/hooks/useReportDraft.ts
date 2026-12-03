// Edits of a report, kept on this device per department, séquence and report (CE report or a
// teacher's own report) until the backend stores reports.
import { useCallback, useState } from 'react';

import { storage } from '@/api';
type Edits = Partial<Record<string, string>>;

const keyOf = (departmentId: string, sequence: number, scope: string) =>
  scope === 'ce'
    ? `penka.report.${departmentId}.${sequence}`
    : `penka.report.${scope}.${departmentId}.${sequence}`;

function read(key: string): Edits {
  try {
    return JSON.parse(storage.get(key) ?? '{}') as Edits;
  } catch {
    return {};
  }
}

/** `scope`: 'ce' for the department report, or a member id for a teacher's own report. */
export function useReportDraft(departmentId: string, sequence: number, scope = 'ce') {
  const key = keyOf(departmentId, sequence, scope);
  const [state, setState] = useState<{ key: string; edits: Edits }>(() => ({ key, edits: read(key) }));
  const edits = state.key === key ? state.edits : read(key);

  const setText = useCallback(
    (section: string, text: string) => {
      const next = { ...edits, [section]: text };
      storage.set(key, JSON.stringify(next));
      setState({ key, edits: next });
    },
    [edits, key],
  );

  const reset = useCallback(() => {
    storage.set(key, null);
    setState({ key, edits: {} });
  }, [key]);

  return { edits, setText, reset };
}
