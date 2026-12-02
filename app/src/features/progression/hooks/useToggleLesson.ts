import { api } from '@/api';
import { useMutation } from '@/hooks/useMutation';

import { useActiveDepartment } from '../../departments/DepartmentProvider';

/** Tick or untick a lesson of the fiche for a class. */
export function useToggleLesson() {
  const { departmentId } = useActiveDepartment();
  return useMutation(
    async (classId: string, lessonId: string, done: boolean) => {
      await api.progress.setDone(departmentId, classId, lessonId, done);
      return true;
    },
    [`progress:${departmentId}`],
  );
}
