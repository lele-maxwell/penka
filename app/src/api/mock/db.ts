// The mock database: plain arrays kept in memory and saved in browser storage,
// so data entered in the demo survives a page reload.
import type {
  Department,
  Invitation,
  LessonProgress,
  Member,
  NationalLesson,
  SchoolClass,
  SequencePeriod,
  SequenceResult,
  Subject,
  User,
} from '../types';

import { storage } from '../storage';

import { buildSeed } from './seed';

export type DbUser = User & { password: string };
export type DbMember = Member & { departmentId: string };
export type DbPeriod = SequencePeriod & { departmentId: string };

export type Db = {
  version: number;
  users: DbUser[];
  subjects: Subject[];
  departments: Department[];
  members: DbMember[];
  invitations: Invitation[];
  classes: SchoolClass[];
  lessons: NationalLesson[];
  progress: LessonProgress[];
  results: SequenceResult[];
  periods: DbPeriod[];
};

export const DB_VERSION = 1;
const KEY = 'penka.mockdb';

function load(): Db {
  try {
    const raw = storage.get(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Db;
      if (parsed.version === DB_VERSION) return parsed;
    }
  } catch {
    // Broken or old data: start again from the seed.
  }
  return buildSeed();
}

let db: Db | null = null;

export function getDb(): Db {
  if (!db) db = load();
  return db;
}

export function saveDb() {
  storage.set(KEY, JSON.stringify(getDb()));
}

/** Back to the original demo data (used by tests and the "reset" action). */
export function resetDb() {
  db = buildSeed();
  saveDb();
}
