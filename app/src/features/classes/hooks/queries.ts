// Loading the active department's data. Keys start with the data name, then the department id,
// so a save can refresh exactly what changed (e.g. invalidate('results:')).
import { api, type Level, type NationalLesson } from '@/api';
import { useQuery } from '@/hooks/useQuery';

import { useActiveDepartment } from '../../departments/DepartmentProvider';

export function useClasses() {
  const { departmentId } = useActiveDepartment();
  return useQuery(`classes:${departmentId}`, () => api.classes.list(departmentId));
}

export function useMembers() {
  const { departmentId } = useActiveDepartment();
  return useQuery(`members:${departmentId}`, () => api.members.list(departmentId));
}

export function useProgressList() {
  const { departmentId } = useActiveDepartment();
  return useQuery(`progress:${departmentId}`, () => api.progress.list(departmentId));
}

export function useResults() {
  const { departmentId } = useActiveDepartment();
  return useQuery(`results:${departmentId}`, () => api.sequences.results(departmentId));
}

export function usePeriods() {
  const { departmentId } = useActiveDepartment();
  return useQuery(`periods:${departmentId}`, () => api.sequences.periods(departmentId));
}

/** National fiche lessons for several levels at once (levels: sorted, no duplicates). */
export function useFiches(levels: Level[]) {
  const { departmentId } = useActiveDepartment();
  const key = levels.length ? `fiches:${departmentId}:${levels.join(',')}` : null;
  return useQuery(key, async () => {
    const lists = await Promise.all(levels.map((l) => api.fiches.list(departmentId, l)));
    return Object.fromEntries(levels.map((l, i) => [l, lists[i]])) as Partial<
      Record<Level, NationalLesson[]>
    >;
  });
}
