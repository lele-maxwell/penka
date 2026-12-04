import { api, ApiError, tokenStore } from '@/api';
import { resetDb, DEMO_PASSWORD } from '@/api/mock';

const counts = { evaluatedBoys: 10, evaluatedGirls: 12, passedBoys: 4, passedGirls: 7, average: 9.5 };

beforeEach(() => {
  resetDb();
  tokenStore.set(null);
});

const signIn = (email: string) => api.auth.signIn(email, DEMO_PASSWORD);

test('wrong password is refused with a French message', async () => {
  await expect(api.auth.signIn('hod@penka.demo', 'nope')).rejects.toThrow(
    'Adresse e-mail ou mot de passe incorrect.',
  );
});

test('a person in two departments sees both, with their role in each', async () => {
  await signIn('hod@penka.demo');
  const mine = await api.departments.listMine();
  expect(mine.map((d) => [d.department.id, d.role])).toEqual([
    ['d-collines', 'hod'],
    ['d-manguiers', 'teacher'],
  ]);
});

test('departments never meet: a teacher cannot read another department', async () => {
  await signIn('enseignant@penka.demo');
  await expect(api.classes.list('d-manguiers')).rejects.toMatchObject({ code: 'forbidden' });
});

test('a teacher sees only their own classes, the HOD sees all', async () => {
  await signIn('enseignant@penka.demo');
  const own = await api.classes.list('d-collines');
  expect(own.every((c) => c.teacherId === 'm-tchoua')).toBe(true);
  await signIn('hod@penka.demo');
  expect((await api.classes.list('d-collines')).length).toBeGreaterThan(own.length);
});

test('a teacher cannot do HOD actions', async () => {
  await signIn('enseignant@penka.demo');
  await expect(api.sequences.setClosed('d-collines', 2, true)).rejects.toBeInstanceOf(ApiError);
  await expect(
    api.members.add('d-collines', { fullName: 'X Y Z', grade: 'PLEG', contact: '' }),
  ).rejects.toMatchObject({
    code: 'forbidden',
  });
});

test('≥ 10 cannot be more than evaluated', async () => {
  await signIn('enseignant@penka.demo');
  await expect(
    api.sequences.saveResult('d-collines', 'c-6e1', 2, { ...counts, passedBoys: 11 }),
  ).rejects.toThrow('« ≥ 10 » ne peut pas dépasser « évalués »');
});

test('a closed séquence refuses changes until the HOD reopens it', async () => {
  await signIn('enseignant@penka.demo');
  await expect(api.sequences.saveResult('d-collines', 'c-6e1', 1, counts)).rejects.toMatchObject({
    code: 'closed',
  });
  await signIn('hod@penka.demo');
  await api.sequences.setClosed('d-collines', 1, false);
  await signIn('enseignant@penka.demo');
  const saved = await api.sequences.saveResult('d-collines', 'c-6e1', 1, counts);
  expect(saved.updatedBy).toBe('TCHOUA Brigitte');
});

test('HOD sign-up creates the department and the invitations', async () => {
  const { departmentId } = await api.auth.signUpHod({
    fullName: 'EKANE Rose',
    email: 'rose@exemple.cm',
    password: 'motdepasse',
    department: { schoolName: 'Lycée de test', town: 'Buea', subjectId: 'svteehb', schoolYear: '2026-2027' },
    invites: [{ fullName: 'TABI Jean', contact: 'jean@exemple.cm' }],
  });
  const members = await api.members.list(departmentId);
  expect(members.map((m) => [m.fullName, m.role, m.status])).toEqual([
    ['EKANE Rose', 'hod', 'active'],
    ['TABI Jean', 'teacher', 'invited'],
  ]);
  expect((await api.fiches.list(departmentId, '6e')).length).toBeGreaterThan(40);
});

test('an invited teacher activates their access with the link', async () => {
  const preview = await api.auth.getInvitation('demo-kamga');
  expect(preview.department.schoolName).toBe('Lycée bilingue des Collines');
  await api.auth.acceptInvitation('DEMO-KAMGA', {
    fullName: 'KAMGA Didier',
    email: 'kamga@exemple.cm',
    password: 'motdepasse',
  });
  const mine = await api.departments.listMine();
  expect(mine).toHaveLength(1);
  expect(mine[0].role).toBe('teacher');
  await expect(api.auth.getInvitation('DEMO-KAMGA')).rejects.toMatchObject({ code: 'not_found' });
});

test('the HOD cannot remove a teacher who still has classes', async () => {
  await signIn('hod@penka.demo');
  await expect(api.members.remove('d-collines', 'm-fotso')).rejects.toThrow(
    'Cet enseignant a encore des classes',
  );
});

test('closing a séquence moves the current séquence forward', async () => {
  await signIn('hod@penka.demo');
  await api.sequences.setClosed('d-collines', 2, true);
  const mine = await api.departments.listMine();
  expect(mine.find((d) => d.department.id === 'd-collines')?.department.currentSequence).toBe(3);
});
