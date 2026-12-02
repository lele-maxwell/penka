// Everything screens need about each class in one list: fiche, lessons done, progress status, results.
// `mine: true` keeps only the classes the signed-in person teaches (also for an HOD).
import { useMemo } from 'react';

import type { Department, Level, Member, NationalLesson, SchoolClass, SequenceResult } from '@/api';
import { LEVELS } from '@/domain/levels';
import { classProgress, type ClassProgress } from '@/domain/progress';
import { schoolWeek } from '@/domain/school-year';

import { useActiveDepartment } from '../../departments/DepartmentProvider';

import { useClasses, useFiches, useMembers, usePeriods, useProgressList, useResults } from './queries';

export type ClassOverview = {
  cls: SchoolClass;
  teacher: Member | undefined;
  lessons: NationalLesson[];
  doneIds: Set<string>;
  progress: ClassProgress;
  results: Partial<Record<number, SequenceResult>>;
};

export type Overview = {
  department: Department;
  week: number;
  currentSequence: number;
  closed: Set<number>;
  classes: ClassOverview[];
};

export function useClassOverview({ mine = false } = {}) {
  const { department, memberId } = useActiveDepartment();
  const classes = useClasses();
  const members = useMembers();
  const progress = useProgressList();
  const results = useResults();
  const periods = usePeriods();
  const levels = useMemo(
    () => LEVELS.filter((l) => classes.data?.some((c) => c.level === l)) as Level[],
    [classes.data],
  );
  const fiches = useFiches(levels);

  const parts = [classes, members, progress, results, periods];
  const loading = parts.some((p) => p.loading) || (levels.length > 0 && fiches.loading);
  const error = [...parts, fiches].find((p) => p.error)?.error ?? null;

  const data = useMemo<Overview | undefined>(() => {
    if (!classes.data || !members.data || !progress.data || !results.data || !periods.data) return undefined;
    if (levels.length && !fiches.data) return undefined;
    const week = schoolWeek(department.yearStart);
    const list = classes.data
      .filter((c) => !mine || c.teacherId === memberId)
      .map((cls) => {
        const lessons = fiches.data?.[cls.level] ?? [];
        const doneIds = new Set(progress.data!.filter((p) => p.classId === cls.id).map((p) => p.lessonId));
        const res: ClassOverview['results'] = {};
        results.data!.filter((r) => r.classId === cls.id).forEach((r) => (res[r.sequence] = r));
        return {
          cls,
          teacher: members.data!.find((m) => m.id === cls.teacherId),
          lessons,
          doneIds,
          progress: classProgress(lessons, doneIds.size, week),
          results: res,
        };
      });
    return {
      department,
      week,
      currentSequence: department.currentSequence,
      closed: new Set(periods.data.filter((p) => p.closed).map((p) => p.sequence)),
      classes: list,
    };
  }, [
    classes.data,
    members.data,
    progress.data,
    results.data,
    periods.data,
    fiches.data,
    levels,
    department,
    mine,
    memberId,
  ]);

  const reload = () => [...parts, fiches].forEach((p) => p.reload());
  return { data, loading: loading && !data, error, reload };
}
