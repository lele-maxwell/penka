// Demo people and departments. Every name and school here is invented.
import type { Department, Subject } from '../../types';
import type { DbMember, DbUser } from '../db';

export const DEMO_PASSWORD = 'penka2026';

export const SUBJECTS: Subject[] = [
  { id: 'svteehb', code: 'SVTEEHB', name: 'SVTEEHB', fichesAvailable: true },
  { id: 'maths', code: 'MATHS', name: 'Mathématiques', fichesAvailable: false },
  { id: 'pct', code: 'PCT', name: 'Physique-Chimie-Technologie', fichesAvailable: false },
  { id: 'francais', code: 'FR', name: 'Français', fichesAvailable: false },
];

export const USERS: DbUser[] = [
  { id: 'u-hod', fullName: 'NGUEMO Paul', email: 'hod@penka.demo', password: DEMO_PASSWORD },
  { id: 'u-t1', fullName: 'TCHOUA Brigitte', email: 'enseignant@penka.demo', password: DEMO_PASSWORD },
  { id: 'u-t3', fullName: 'FOTSO Clarisse', email: 'fotso@penka.demo', password: DEMO_PASSWORD },
  { id: 'u-h2', fullName: 'MBARGA Hélène', email: 'mbarga@penka.demo', password: DEMO_PASSWORD },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'd-collines',
    schoolName: 'Lycée bilingue des Collines',
    town: 'Dschang',
    subjectId: 'svteehb',
    subjectName: 'SVTEEHB',
    schoolYear: '2026-2027',
    yearStart: '2026-09-07',
    currentSequence: 2,
  },
  {
    id: 'd-manguiers',
    schoolName: 'Collège Les Manguiers',
    town: 'Foumban',
    subjectId: 'svteehb',
    subjectName: 'SVTEEHB',
    schoolYear: '2026-2027',
    yearStart: '2026-09-07',
    currentSequence: 2,
  },
];

const m = (
  id: string,
  departmentId: string,
  userId: string | null,
  fullName: string,
  grade: string,
  contact: string,
  role: DbMember['role'],
  status: DbMember['status'],
  invitedOn: string | null = null,
): DbMember => ({ id, departmentId, userId, fullName, grade, contact, role, status, invitedOn });

export const MEMBERS: DbMember[] = [
  m('m-nguemo', 'd-collines', 'u-hod', 'NGUEMO Paul', 'PLEG', 'hod@penka.demo', 'hod', 'active'),
  m(
    'm-tchoua',
    'd-collines',
    'u-t1',
    'TCHOUA Brigitte',
    'PLEG',
    'enseignant@penka.demo',
    'teacher',
    'active',
  ),
  m(
    'm-kamga',
    'd-collines',
    null,
    'KAMGA Didier',
    'PCEG',
    '+237 6 00 00 00 00',
    'teacher',
    'invited',
    '2026-11-18',
  ),
  m('m-fotso', 'd-collines', 'u-t3', 'FOTSO Clarisse', 'PLEG', 'fotso@penka.demo', 'teacher', 'active'),
  m('m-mbarga', 'd-manguiers', 'u-h2', 'MBARGA Hélène', 'PLEG', 'mbarga@penka.demo', 'hod', 'active'),
  m('m-nguemo2', 'd-manguiers', 'u-hod', 'NGUEMO Paul', 'PLEG', 'hod@penka.demo', 'teacher', 'active'),
];
