import { schoolWeek } from '@/domain/school-year';

import type { Db } from '../db';

import { buildProgress, buildResults } from './activity';
import { CLASSES } from './classes';
import { buildLessons } from './lessons';
import { DEPARTMENTS, MEMBERS, SUBJECTS, USERS } from './people';

export { DEMO_PASSWORD } from './people';

/** Bump when the demo data changes shape: old saved data is then replaced. */
export const DB_VERSION = 2;

// Builds a fresh copy of the demo data (copies, so the demo can change it freely).
export function buildSeed(): Db {
  const lessons = buildLessons('svteehb');
  const classes = CLASSES.map((c) => ({ ...c }));
  const departments = DEPARTMENTS.map((d) => ({ ...d }));
  return {
    version: DB_VERSION,
    users: USERS.map((u) => ({ ...u })),
    subjects: SUBJECTS.map((s) => ({ ...s })),
    departments,
    members: MEMBERS.map((m) => ({ ...m })),
    invitations: [
      {
        code: 'DEMO-KAMGA',
        departmentId: 'd-collines',
        memberId: 'm-kamga',
        contact: '+237 6 00 00 00 00',
        expiresAt: '2099-01-01',
      },
    ],
    classes,
    lessons,
    progress: buildProgress(classes, lessons, schoolWeek('2026-09-07')),
    results: buildResults(classes, departments),
    periods: departments.flatMap((d) =>
      [1, 2, 3, 4, 5, 6].map((s) => ({
        departmentId: d.id,
        sequence: s,
        closed: s < d.currentSequence,
        closedAt: s < d.currentSequence ? '2026-10-30' : null,
        closedBy: s < d.currentSequence ? 'Chef de département' : null,
      })),
    ),
  };
}
