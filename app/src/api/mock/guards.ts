// The same checks the real server will do on every request (decision 0005):
// who is calling, do they belong to this department, do they have the right role.
import { ApiError } from '../errors';
import type { Role } from '../types';
import { tokenStore } from '../token';

import { getDb, type DbMember, type DbUser } from './db';

export const TOKEN_PREFIX = 'mock:';

export function currentUser(): DbUser {
  const token = tokenStore.get();
  const user = token?.startsWith(TOKEN_PREFIX)
    ? getDb().users.find((u) => u.id === token.slice(TOKEN_PREFIX.length))
    : undefined;
  if (!user) throw new ApiError('unauthorized', 'Votre session a expiré. Reconnectez-vous.');
  return user;
}

/** The caller's membership in this department, or an error. `role: 'hod'` refuses teachers. */
export function requireMember(departmentId: string, role?: Role): { user: DbUser; member: DbMember } {
  const user = currentUser();
  const member = getDb().members.find((m) => m.departmentId === departmentId && m.userId === user.id);
  if (!member) throw new ApiError('forbidden', 'Vous ne faites pas partie de ce département.');
  if (role === 'hod' && member.role !== 'hod') {
    throw new ApiError('forbidden', 'Seul le chef de département peut faire cette action.');
  }
  return { user, member };
}

/** A class the caller may see or change: any class for the HOD, only their own for a teacher. */
export function requireClass(departmentId: string, classId: string) {
  const { user, member } = requireMember(departmentId);
  const cls = getDb().classes.find((c) => c.id === classId && c.departmentId === departmentId);
  if (!cls) throw new ApiError('not_found', 'Classe introuvable.');
  if (member.role !== 'hod' && cls.teacherId !== member.id) {
    throw new ApiError('forbidden', 'Cette classe n’est pas l’une des vôtres.');
  }
  return { user, member, cls };
}

/** Ids of the classes the caller may see in this department. */
export function visibleClassIds(departmentId: string): Set<string> {
  const { member } = requireMember(departmentId);
  return new Set(
    getDb()
      .classes.filter(
        (c) => c.departmentId === departmentId && (member.role === 'hod' || c.teacherId === member.id),
      )
      .map((c) => c.id),
  );
}

export const strip = <T extends { departmentId?: string }>(row: T) => {
  const { departmentId: _omit, ...rest } = row;
  return rest;
};
