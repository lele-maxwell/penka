import type { PenkaApi } from '../../contract';
import type { NewClass } from '../../types';
import { getDb } from '../db';
import { requireClass, requireMember, visibleClassIds } from '../guards';
import { newId } from '../random';
import { check, clean } from '../validate';

import { LEVELS } from '@/domain/levels';

function checkClass(departmentId: string, input: NewClass) {
  check(clean(input.name).length >= 2, 'Indiquez le nom de la classe.');
  check(LEVELS.includes(input.level), 'Choisissez le niveau.');
  check(
    input.boys >= 0 && input.girls >= 0 && input.boys + input.girls > 0,
    'Indiquez l’effectif garçons et filles.',
  );
  check(input.hoursPerWeek > 0 && input.hoursPerWeek <= 12, 'Heures par semaine entre 1 et 12.');
  const teacher = getDb().members.find((m) => m.id === input.teacherId && m.departmentId === departmentId);
  check(!!teacher, 'Choisissez l’enseignant de la classe.');
}

export const classes: PenkaApi['classes'] = {
  async list(departmentId) {
    const ids = visibleClassIds(departmentId);
    return getDb().classes.filter((c) => ids.has(c.id));
  },

  async create(departmentId, input) {
    requireMember(departmentId, 'hod');
    checkClass(departmentId, input);
    const cls = { ...input, name: clean(input.name), id: newId('c'), departmentId };
    getDb().classes.push(cls);
    return cls;
  },

  async update(departmentId, classId, input) {
    requireMember(departmentId, 'hod');
    const { cls } = requireClass(departmentId, classId);
    checkClass(departmentId, input);
    Object.assign(cls, { ...input, name: clean(input.name) });
    return cls;
  },

  async remove(departmentId, classId) {
    requireMember(departmentId, 'hod');
    requireClass(departmentId, classId);
    const db = getDb();
    db.classes = db.classes.filter((c) => c.id !== classId);
    db.progress = db.progress.filter((p) => p.classId !== classId);
    db.results = db.results.filter((r) => r.classId !== classId);
  },
};
