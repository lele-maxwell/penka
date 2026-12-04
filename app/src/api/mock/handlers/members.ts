import type { PenkaApi } from '../../contract';
import { ApiError } from '../../errors';
import type { NewMember } from '../../types';
import { getDb } from '../db';
import { requireMember, strip } from '../guards';
import { newId } from '../random';
import { check, clean } from '../validate';

import { inDays, today } from './auth';

function checkMember(input: NewMember) {
  check(clean(input.fullName).length >= 3, 'Indiquez le nom de l’enseignant.');
}

function find(departmentId: string, memberId: string) {
  const m = getDb().members.find((x) => x.id === memberId && x.departmentId === departmentId);
  if (!m) throw new ApiError('not_found', 'Enseignant introuvable.');
  return m;
}

export const members: PenkaApi['members'] = {
  async list(departmentId) {
    requireMember(departmentId);
    return getDb()
      .members.filter((m) => m.departmentId === departmentId)
      .map(strip);
  },

  async add(departmentId, input) {
    requireMember(departmentId, 'hod');
    checkMember(input);
    const m = {
      id: newId('m'),
      departmentId,
      userId: null,
      fullName: clean(input.fullName),
      grade: input.grade,
      contact: input.contact.trim(),
      role: 'teacher' as const,
      status: 'not_invited' as const,
      invitedOn: null,
    };
    getDb().members.push(m);
    return strip(m);
  },

  async update(departmentId, memberId, input) {
    requireMember(departmentId, 'hod');
    checkMember(input);
    const m = find(departmentId, memberId);
    Object.assign(m, { fullName: clean(input.fullName), grade: input.grade, contact: input.contact.trim() });
    return strip(m);
  },

  async invite(departmentId, memberId, contact) {
    requireMember(departmentId, 'hod');
    const m = find(departmentId, memberId);
    check(m.status !== 'active', 'Cet enseignant a déjà accès à Penka.');
    const value = contact.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || value.replace(/\D/g, '').length >= 9;
    check(ok, 'Indiquez une adresse e-mail ou un numéro de téléphone valide.');
    const db = getDb();
    db.invitations = db.invitations.filter((i) => i.memberId !== memberId);
    const inv = {
      code: newId('INV').toUpperCase(),
      departmentId,
      memberId,
      contact: value,
      expiresAt: inDays(7),
    };
    db.invitations.push(inv);
    Object.assign(m, { contact: value, status: 'invited', invitedOn: today() });
    return inv;
  },

  async remove(departmentId, memberId) {
    const { member: me } = requireMember(departmentId, 'hod');
    check(memberId !== me.id, 'Vous ne pouvez pas vous retirer vous-même.');
    const db = getDb();
    find(departmentId, memberId);
    check(
      !db.classes.some((c) => c.teacherId === memberId),
      'Cet enseignant a encore des classes. Affectez-les d’abord à un autre enseignant.',
    );
    db.members = db.members.filter((m) => m.id !== memberId);
    db.invitations = db.invitations.filter((i) => i.memberId !== memberId);
  },
};
