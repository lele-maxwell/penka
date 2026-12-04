// HOD actions on teachers, classes and séquences. Each one refreshes the data it changes.
import { api, type NewClass, type NewMember } from '@/api';
import { useMutation } from '@/hooks/useMutation';

import { useActiveDepartment } from '../../departments/DepartmentProvider';

export function useMemberActions() {
  const { departmentId: d } = useActiveDepartment();
  const keys = [`members:${d}`];
  return {
    add: useMutation((input: NewMember) => api.members.add(d, input), keys),
    update: useMutation((id: string, input: NewMember) => api.members.update(d, id, input), keys),
    invite: useMutation((id: string, contact: string) => api.members.invite(d, id, contact), keys),
    remove: useMutation(async (id: string) => {
      await api.members.remove(d, id);
      return true;
    }, keys),
  };
}

export function useClassActions() {
  const { departmentId: d } = useActiveDepartment();
  const keys = [`classes:${d}`, `fiches:${d}`, `progress:${d}`, `results:${d}`];
  return {
    create: useMutation((input: NewClass) => api.classes.create(d, input), keys),
    update: useMutation((id: string, input: NewClass) => api.classes.update(d, id, input), keys),
    remove: useMutation(async (id: string) => {
      await api.classes.remove(d, id);
      return true;
    }, keys),
  };
}

export function useSequenceActions() {
  const { departmentId: d } = useActiveDepartment();
  return useMutation(
    (sequence: number, closed: boolean) => api.sequences.setClosed(d, sequence, closed),
    [`periods:${d}`, 'departments:mine:'],
  );
}
