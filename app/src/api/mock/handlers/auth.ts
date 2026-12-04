import type { PenkaApi } from '../../contract';
import { ApiError } from '../../errors';
import { tokenStore } from '../../token';
import type { Session } from '../../types';
import { getDb, type DbUser } from '../db';
import { currentUser, TOKEN_PREFIX } from '../guards';
import { newId } from '../random';
import { check, clean, EMAIL } from '../validate';

import { createDepartment } from './departments';

const publicUser = ({ password: _omit, ...u }: DbUser) => u;

function openSession(user: DbUser): Session {
  const token = TOKEN_PREFIX + user.id;
  tokenStore.set(token);
  return { token, user: publicUser(user) };
}

function checkAccount(fullName: string, email: string, password: string) {
  check(clean(fullName).length >= 3, 'Indiquez votre nom complet.');
  check(EMAIL.test(email.trim()), 'Adresse e-mail invalide.');
  check(password.length >= 8, 'Le mot de passe doit avoir au moins 8 caractères.');
  const taken = getDb().users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (taken) throw new ApiError('conflict', 'Un compte existe déjà avec cette adresse e-mail.');
}

function invitationOf(code: string) {
  const db = getDb();
  const inv = db.invitations.find((i) => i.code.toUpperCase() === code.trim().toUpperCase());
  const member = inv && db.members.find((m) => m.id === inv.memberId);
  const department = inv && db.departments.find((d) => d.id === inv.departmentId);
  if (!inv || !member || !department || member.status === 'active') {
    throw new ApiError('not_found', 'Cette invitation n’existe pas ou a déjà été utilisée.');
  }
  return { inv, member, department, expired: new Date(inv.expiresAt) < new Date() };
}

export const auth: PenkaApi['auth'] = {
  async signIn(email, password) {
    const user = getDb().users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || user.password !== password) {
      throw new ApiError('unauthorized', 'Adresse e-mail ou mot de passe incorrect.');
    }
    return openSession(user);
  },

  async signOut() {
    tokenStore.set(null);
  },

  async me() {
    return publicUser(currentUser());
  },

  async signUpHod(input) {
    checkAccount(input.fullName, input.email, input.password);
    const db = getDb();
    const user: DbUser = {
      id: newId('u'),
      fullName: clean(input.fullName),
      email: input.email.trim(),
      password: input.password,
    };
    db.users.push(user);
    const session = openSession(user);
    const department = createDepartment(input.department, user);
    for (const inv of input.invites) {
      if (clean(inv.fullName).length < 3) continue;
      const member = {
        id: newId('m'),
        departmentId: department.id,
        userId: null,
        fullName: clean(inv.fullName),
      };
      db.members.push({
        ...member,
        grade: '',
        contact: inv.contact.trim(),
        role: 'teacher',
        status: 'invited',
        invitedOn: today(),
      });
      db.invitations.push({
        code: newId('INV').toUpperCase(),
        departmentId: department.id,
        memberId: member.id,
        contact: inv.contact.trim(),
        expiresAt: inDays(7),
      });
    }
    return { session, departmentId: department.id };
  },

  async getInvitation(code) {
    const { inv, member, department, expired } = invitationOf(code);
    const hod = getDb().members.find((m) => m.departmentId === department.id && m.role === 'hod');
    return {
      code: inv.code,
      fullName: member.fullName,
      contact: member.contact,
      hodName: hod?.fullName ?? '',
      department,
      expired,
    };
  },

  async acceptInvitation(code, input) {
    const { inv, member, expired } = invitationOf(code);
    if (expired) throw new ApiError('invalid', 'Cette invitation a expiré. Demandez-en une nouvelle.');
    checkAccount(input.fullName, input.email, input.password);
    const db = getDb();
    const user: DbUser = {
      id: newId('u'),
      fullName: clean(input.fullName),
      email: input.email.trim(),
      password: input.password,
    };
    db.users.push(user);
    Object.assign(member, { userId: user.id, fullName: user.fullName, status: 'active' });
    db.invitations = db.invitations.filter((i) => i !== inv);
    return openSession(user);
  },
};

export const today = () => new Date().toISOString().slice(0, 10);
export const inDays = (n: number) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
