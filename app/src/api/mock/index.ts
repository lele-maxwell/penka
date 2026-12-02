// Builds the mock API: the real handlers, plus a short delay (like a network) and saving after changes.
import type { PenkaApi } from '../contract';

import { saveDb } from './db';
import { auth } from './handlers/auth';
import { classes } from './handlers/classes';
import { departments, subjects } from './handlers/departments';
import { fiches, progress, sequences } from './handlers/learning';
import { members } from './handlers/members';

const READS = new Set(['list', 'listMine', 'me', 'getInvitation', 'periods', 'results']);

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

type AnyFn = (...args: never[]) => Promise<unknown>;

function wrap<T extends Record<string, AnyFn>>(group: T, delayMs: number): T {
  const out = {} as Record<string, AnyFn>;
  for (const [name, fn] of Object.entries(group)) {
    out[name] = async (...args: never[]) => {
      if (delayMs) await pause(delayMs);
      const result = await fn(...args);
      if (!READS.has(name)) saveDb();
      // Copy so screens never change the mock data by accident.
      return result === undefined ? result : JSON.parse(JSON.stringify(result));
    };
  }
  return out as T;
}

export function createMockApi({ delayMs = process.env.NODE_ENV === 'test' ? 0 : 180 } = {}): PenkaApi {
  return {
    auth: wrap(auth, delayMs),
    subjects: wrap(subjects, delayMs),
    departments: wrap(departments, delayMs),
    members: wrap(members, delayMs),
    classes: wrap(classes, delayMs),
    fiches: wrap(fiches, delayMs),
    progress: wrap(progress, delayMs),
    sequences: wrap(sequences, delayMs),
  };
}

export { resetDb } from './db';
export { DEMO_PASSWORD } from './seed';
