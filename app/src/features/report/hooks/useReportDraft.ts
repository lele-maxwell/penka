// The HOD's edits of the report, kept on this device per department and séquence until the backend stores reports.
import { useCallback, useState } from 'react';

import { storage } from '@/api';
import type { ReportSection } from '@/domain/report';

type Edits = Partial<Record<ReportSection['key'], string>>;

const keyOf = (departmentId: string, sequence: number) => `penka.report.${departmentId}.${sequence}`;

function read(key: string): Edits {
  try {
    return JSON.parse(storage.get(key) ?? '{}') as Edits;
  } catch {
    return {};
  }
}

export function useReportDraft(departmentId: string, sequence: number) {
  const key = keyOf(departmentId, sequence);
  const [state, setState] = useState<{ key: string; edits: Edits }>(() => ({ key, edits: read(key) }));
  const edits = state.key === key ? state.edits : read(key);

  const setText = useCallback(
    (section: ReportSection['key'], text: string) => {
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
