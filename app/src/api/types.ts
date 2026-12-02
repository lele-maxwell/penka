// Shapes of the data exchanged with the server. They follow docs/architecture/data-model.md.
// Never add a student name or an individual mark here.

export type Id = string;
export type Role = 'hod' | 'teacher';
export type Level = '6e' | '5e' | '4e' | '3e' | '2nde' | '1ère' | 'Tle';
export type Term = 1 | 2 | 3;

export type User = { id: Id; fullName: string; email: string };
export type Session = { token: string; user: User };

export type Subject = { id: Id; code: string; name: string; fichesAvailable: boolean };

export type Department = {
  id: Id;
  schoolName: string;
  town: string;
  subjectId: Id;
  subjectName: string;
  schoolYear: string; // "2026-2027"
  yearStart: string; // ISO date of the first school week
  currentSequence: number; // 1 to 6
};

/** A department the signed-in person belongs to, with their role and membership id there. */
export type MyDepartment = { department: Department; role: Role; memberId: Id };

/** not_invited: added by the HOD, no invitation yet. invited: link sent. active: has an account. */
export type MemberStatus = 'not_invited' | 'invited' | 'active';

export type Member = {
  id: Id;
  userId: Id | null;
  fullName: string;
  grade: string;
  contact: string; // e-mail or phone, may be empty
  role: Role;
  status: MemberStatus;
  invitedOn: string | null; // ISO date
};

export type Invitation = { code: string; departmentId: Id; memberId: Id; contact: string; expiresAt: string };

export type InvitationPreview = {
  code: string;
  fullName: string;
  contact: string;
  hodName: string;
  department: Department;
  expired: boolean;
};

export type SchoolClass = {
  id: Id;
  departmentId: Id;
  name: string; // "4e Espagnol 1"
  level: Level;
  teacherId: Id; // membership id
  boys: number;
  girls: number;
  hoursPerWeek: number;
};

export type NationalLesson = {
  id: Id;
  subjectId: Id;
  level: Level;
  order: number;
  title: string;
  term: Term;
};

export type LessonProgress = { classId: Id; lessonId: Id; doneOn: string; enteredBy: string };

/** Class counts for one séquence. "passed" = students with a mark of 10 or more. */
export type SequenceCounts = {
  evaluatedBoys: number;
  evaluatedGirls: number;
  passedBoys: number;
  passedGirls: number;
  average: number | null;
};

export type SequenceResult = SequenceCounts & {
  classId: Id;
  sequence: number;
  updatedAt: string;
  updatedBy: string;
};

export type SequencePeriod = {
  sequence: number;
  closed: boolean;
  closedAt: string | null;
  closedBy: string | null;
};

// ---- Inputs

export type NewDepartment = { schoolName: string; town: string; subjectId: Id; schoolYear: string };

export type HodSignUp = {
  fullName: string;
  email: string;
  password: string;
  department: NewDepartment;
  invites: { fullName: string; contact: string }[];
};

export type NewMember = { fullName: string; grade: string; contact: string };
export type NewClass = Omit<SchoolClass, 'id' | 'departmentId'>;
