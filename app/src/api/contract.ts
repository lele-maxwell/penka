// Everything the app can ask the server. The mock (mock/) and later the real HTTP client (http/)
// both implement this interface, so screens and hooks never change when we switch.
// Every department call takes the department id: the server checks membership and role each time.
import type {
  Department,
  HodSignUp,
  Id,
  Invitation,
  InvitationPreview,
  LessonProgress,
  Level,
  Member,
  MyDepartment,
  NationalLesson,
  NewClass,
  NewDepartment,
  NewMember,
  SchoolClass,
  SequenceCounts,
  SequencePeriod,
  SequenceResult,
  Session,
  Subject,
  User,
} from './types';

export interface PenkaApi {
  auth: {
    signIn(email: string, password: string): Promise<Session>;
    signOut(): Promise<void>;
    me(): Promise<User>;
    signUpHod(input: HodSignUp): Promise<{ session: Session; departmentId: Id }>;
    getInvitation(code: string): Promise<InvitationPreview>;
    acceptInvitation(
      code: string,
      input: { fullName: string; email: string; password: string },
    ): Promise<Session>;
  };
  subjects: {
    list(): Promise<Subject[]>;
  };
  departments: {
    listMine(): Promise<MyDepartment[]>;
    create(input: NewDepartment): Promise<Department>;
  };
  members: {
    list(departmentId: Id): Promise<Member[]>;
    add(departmentId: Id, input: NewMember): Promise<Member>;
    update(departmentId: Id, memberId: Id, input: NewMember): Promise<Member>;
    invite(departmentId: Id, memberId: Id, contact: string): Promise<Invitation>;
    remove(departmentId: Id, memberId: Id): Promise<void>;
  };
  classes: {
    /** HOD: every class of the department. Teacher: only their own classes. */
    list(departmentId: Id): Promise<SchoolClass[]>;
    create(departmentId: Id, input: NewClass): Promise<SchoolClass>;
    update(departmentId: Id, classId: Id, input: NewClass): Promise<SchoolClass>;
    remove(departmentId: Id, classId: Id): Promise<void>;
  };
  fiches: {
    /** National fiche de progression of the department's subject for one level. */
    list(departmentId: Id, level: Level): Promise<NationalLesson[]>;
  };
  progress: {
    list(departmentId: Id): Promise<LessonProgress[]>;
    setDone(departmentId: Id, classId: Id, lessonId: Id, done: boolean): Promise<void>;
  };
  sequences: {
    periods(departmentId: Id): Promise<SequencePeriod[]>;
    setClosed(departmentId: Id, sequence: number, closed: boolean): Promise<SequencePeriod>;
    results(departmentId: Id): Promise<SequenceResult[]>;
    saveResult(
      departmentId: Id,
      classId: Id,
      sequence: number,
      counts: SequenceCounts,
    ): Promise<SequenceResult>;
  };
}
