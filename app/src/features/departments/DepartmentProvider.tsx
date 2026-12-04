// The departments of the signed-in person and the one they are working in (the "active" one).
// Everything inside the signed-in space reads the active department from here.
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { api, storage, type MyDepartment } from '@/api';
import { useQuery } from '@/hooks/useQuery';

import { useSession } from '../auth/SessionProvider';

type DepartmentsValue = {
  list: MyDepartment[] | undefined;
  loading: boolean;
  error: string | null;
  reload: () => void;
  active: MyDepartment | null;
  select: (departmentId: string) => void;
};

const Ctx = createContext<DepartmentsValue | null>(null);

const keyFor = (userId: string) => `penka.department.${userId}`;

export function DepartmentProvider({ children }: { children: ReactNode }) {
  const { user } = useSession();
  const query = useQuery(user ? `departments:mine:${user.id}` : null, () => api.departments.listMine());
  const [chosen, setChosen] = useState<string | null>(null);

  const saved = user ? (chosen ?? storage.get(keyFor(user.id))) : null;
  const list = query.data;
  // Active: the one chosen before if still a member, else the only one, else none (the person picks).
  const active = list?.find((d) => d.department.id === saved) ?? (list?.length === 1 ? list[0] : null);

  const select = useCallback(
    (id: string) => {
      if (user) storage.set(keyFor(user.id), id);
      setChosen(id);
    },
    [user],
  );

  const value = useMemo(
    () => ({ list, loading: query.loading, error: query.error, reload: query.reload, active, select }),
    [list, query.loading, query.error, query.reload, active, select],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDepartments(): DepartmentsValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useDepartments must be used inside <DepartmentProvider>');
  return ctx;
}

/** Inside the signed-in space the layout guarantees an active department. */
export function useActiveDepartment() {
  const { active } = useDepartments();
  if (!active) throw new Error('No active department: the space layout should have redirected.');
  return { ...active, departmentId: active.department.id, isHod: active.role === 'hod' };
}

export const homeOf = (d: MyDepartment) => (d.role === 'hod' ? '/hod' : '/enseignant');
