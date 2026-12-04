import { api, type SequenceCounts } from '@/api';
import { useMutation } from '@/hooks/useMutation';

import { useActiveDepartment } from '../../departments/DepartmentProvider';

export function useSaveResult() {
  const { departmentId } = useActiveDepartment();
  return useMutation(
    (classId: string, sequence: number, counts: SequenceCounts) =>
      api.sequences.saveResult(departmentId, classId, sequence, counts),
    [`results:${departmentId}`],
  );
}
