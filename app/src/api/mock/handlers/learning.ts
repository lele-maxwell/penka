// Fiches (national lessons), lessons done, séquence periods and results.
import type { PenkaApi } from '../../contract';
import { ApiError } from '../../errors';
import type { SequenceCounts } from '../../types';
import { getDb } from '../db';
import { requireClass, requireMember, strip, visibleClassIds } from '../guards';
import { check } from '../validate';

export const fiches: PenkaApi['fiches'] = {
  async list(departmentId, level) {
    const { member } = requireMember(departmentId);
    const dep = getDb().departments.find((d) => d.id === member.departmentId)!;
    return getDb()
      .lessons.filter((l) => l.subjectId === dep.subjectId && l.level === level)
      .sort((a, b) => a.order - b.order);
  },
};

export const progress: PenkaApi['progress'] = {
  async list(departmentId) {
    const ids = visibleClassIds(departmentId);
    return getDb().progress.filter((p) => ids.has(p.classId));
  },

  async setDone(departmentId, classId, lessonId, done) {
    const { user, cls } = requireClass(departmentId, classId);
    const db = getDb();
    const lesson = db.lessons.find((l) => l.id === lessonId && l.level === cls.level);
    if (!lesson) throw new ApiError('not_found', 'Leçon introuvable dans la fiche de cette classe.');
    db.progress = db.progress.filter((p) => !(p.classId === classId && p.lessonId === lessonId));
    if (done)
      db.progress.push({
        classId,
        lessonId,
        doneOn: new Date().toISOString().slice(0, 10),
        enteredBy: user.fullName,
      });
  },
};

export function checkCounts(c: SequenceCounts) {
  const whole = [c.evaluatedBoys, c.evaluatedGirls, c.passedBoys, c.passedGirls];
  check(
    whole.every((n) => Number.isInteger(n) && n >= 0),
    'Les effectifs sont des nombres entiers positifs.',
  );
  check(c.passedBoys <= c.evaluatedBoys, 'Garçons : « ≥ 10 » ne peut pas dépasser « évalués ».');
  check(c.passedGirls <= c.evaluatedGirls, 'Filles : « ≥ 10 » ne peut pas dépasser « évalués ».');
  check(c.average === null || (c.average >= 0 && c.average <= 20), 'La moyenne est entre 0 et 20.');
}

export const sequences: PenkaApi['sequences'] = {
  async periods(departmentId) {
    requireMember(departmentId);
    return getDb()
      .periods.filter((p) => p.departmentId === departmentId)
      .sort((a, b) => a.sequence - b.sequence)
      .map(strip);
  },

  async setClosed(departmentId, sequence, closed) {
    const { user } = requireMember(departmentId, 'hod');
    const db = getDb();
    const p = db.periods.find((x) => x.departmentId === departmentId && x.sequence === sequence);
    if (!p) throw new ApiError('not_found', 'Séquence introuvable.');
    Object.assign(
      p,
      closed
        ? { closed, closedAt: new Date().toISOString(), closedBy: user.fullName }
        : { closed, closedAt: null, closedBy: null },
    );
    // The current séquence is the first one still open.
    const dep = db.departments.find((d) => d.id === departmentId)!;
    const open = db.periods
      .filter((x) => x.departmentId === departmentId && !x.closed)
      .map((x) => x.sequence);
    dep.currentSequence = open.length ? Math.min(...open) : 6;
    return strip(p);
  },

  async results(departmentId) {
    const ids = visibleClassIds(departmentId);
    return getDb().results.filter((r) => ids.has(r.classId));
  },

  async saveResult(departmentId, classId, sequence, counts) {
    const { user, cls } = requireClass(departmentId, classId);
    check(sequence >= 1 && sequence <= 6, 'Séquence entre 1 et 6.');
    const db = getDb();
    const period = db.periods.find((p) => p.departmentId === departmentId && p.sequence === sequence);
    if (period?.closed)
      throw new ApiError('closed', 'Cette séquence est clôturée par le chef de département.');
    checkCounts(counts);
    check(
      counts.evaluatedBoys <= cls.boys && counts.evaluatedGirls <= cls.girls,
      'Le nombre d’évalués dépasse l’effectif de la classe.',
    );
    db.results = db.results.filter((r) => !(r.classId === classId && r.sequence === sequence));
    const row = {
      ...counts,
      classId,
      sequence,
      updatedAt: new Date().toISOString(),
      updatedBy: user.fullName,
    };
    db.results.push(row);
    return row;
  },
};
