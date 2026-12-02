// Demo activity: lessons ticked and séquence results, made up with repeatable random numbers.
import type { Department, LessonProgress, NationalLesson, SchoolClass, SequenceResult } from '../../types';
import { between, seededRandom } from '../random';

const WEEK_MS = 7 * 24 * 3600 * 1000;

// Lessons a class has done by now: roughly where the fiche says it should be, some ahead, some late.
export function buildProgress(
  classes: SchoolClass[],
  lessons: NationalLesson[],
  weeksDone: number,
): LessonProgress[] {
  return classes.flatMap((cls) => {
    const rnd = seededRandom(cls.id);
    const list = lessons.filter((l) => l.level === cls.level).sort((a, b) => a.order - b.order);
    const termOne = list.filter((l) => l.term === 1).length;
    const expected = Math.round((termOne * Math.min(weeksDone, 11)) / 11);
    const done = Math.max(0, Math.min(list.length, expected + between(rnd, -5, 2)));
    return list.slice(0, done).map((l, i) => ({
      classId: cls.id,
      lessonId: l.id,
      doneOn: new Date(Date.UTC(2026, 8, 8) + (i * weeksDone * WEEK_MS) / Math.max(done, 1))
        .toISOString()
        .slice(0, 10),
      enteredBy: 'Démo',
    }));
  });
}

// Results for the séquences already passed, and for most classes in the current one.
export function buildResults(classes: SchoolClass[], departments: Department[]): SequenceResult[] {
  return classes.flatMap((cls) => {
    const dep = departments.find((d) => d.id === cls.departmentId)!;
    const rnd = seededRandom(cls.id + 'r');
    const base = 0.25 + rnd() * 0.5; // class level: from weak to strong
    const out: SequenceResult[] = [];
    for (let s = 1; s <= dep.currentSequence; s++) {
      if (s === dep.currentSequence && rnd() < 0.25) continue; // not entered yet
      const evaluatedBoys = cls.boys - between(rnd, 0, 2);
      const evaluatedGirls = cls.girls - between(rnd, 0, 2);
      const rate = Math.max(0.03, Math.min(0.97, base + (s - 1) * 0.04 + (rnd() - 0.5) * 0.12));
      const passedBoys = Math.round(evaluatedBoys * Math.max(0, rate - 0.04 + rnd() * 0.08));
      const passedGirls = Math.round(evaluatedGirls * Math.max(0, rate - 0.04 + rnd() * 0.08));
      out.push({
        classId: cls.id,
        sequence: s,
        evaluatedBoys,
        evaluatedGirls,
        passedBoys: Math.min(passedBoys, evaluatedBoys),
        passedGirls: Math.min(passedGirls, evaluatedGirls),
        average: Math.round((5 + rate * 9) * 10) / 10,
        updatedAt: new Date(Date.UTC(2026, 9 + s - 1, 20)).toISOString(),
        updatedBy: 'Démo',
      });
    }
    return out;
  });
}
