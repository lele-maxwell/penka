import type { PenkaApi } from '../../contract';
import type { Department, NewDepartment } from '../../types';
import { getDb, type DbUser } from '../db';
import { currentUser } from '../guards';
import { newId } from '../random';
import { check, clean } from '../validate';

const YEAR = /^\d{4}-\d{4}$/;

// Creates the department and makes the creator its HOD. Séquence 1 is open, the others wait.
export function createDepartment(input: NewDepartment, user: DbUser): Department {
  const db = getDb();
  const subject = db.subjects.find((s) => s.id === input.subjectId);
  check(clean(input.schoolName).length >= 3, 'Indiquez le nom de l’établissement.');
  check(clean(input.town).length >= 2, 'Indiquez la ville.');
  check(!!subject, 'Choisissez la matière.');
  check(YEAR.test(input.schoolYear), 'Année scolaire au format 2026-2027.');
  const department: Department = {
    id: newId('d'),
    schoolName: clean(input.schoolName),
    town: clean(input.town),
    subjectId: subject!.id,
    subjectName: subject!.name,
    schoolYear: input.schoolYear,
    yearStart: `${input.schoolYear.slice(0, 4)}-09-07`,
    currentSequence: 1,
  };
  db.departments.push(department);
  db.members.push({
    id: newId('m'),
    departmentId: department.id,
    userId: user.id,
    fullName: user.fullName,
    grade: '',
    contact: user.email,
    role: 'hod',
    status: 'active',
    invitedOn: null,
  });
  for (let s = 1; s <= 6; s++)
    db.periods.push({
      departmentId: department.id,
      sequence: s,
      closed: false,
      closedAt: null,
      closedBy: null,
    });
  return department;
}

export const departments: PenkaApi['departments'] = {
  async listMine() {
    const user = currentUser();
    const db = getDb();
    return db.members
      .filter((m) => m.userId === user.id)
      .map((m) => ({
        department: db.departments.find((d) => d.id === m.departmentId)!,
        role: m.role,
        memberId: m.id,
      }))
      .filter((x) => !!x.department);
  },

  async create(input) {
    return createDepartment(input, currentUser());
  },
};

export const subjects: PenkaApi['subjects'] = {
  async list() {
    return getDb().subjects;
  },
};
