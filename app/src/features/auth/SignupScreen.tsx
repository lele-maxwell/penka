// "/inscription": an HOD creates their account, their department, then invites teachers.
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import type { NewDepartment } from '@/api';
import { Button, LoadingState, Notice } from '@/components/ui';
import {
  accountSchema,
  contactSchema,
  currentSchoolYear,
  departmentSchema,
  fieldErrors,
} from '@/domain/forms';

import { AccountFields, type AccountValue } from './components/AccountFields';
import { AuthLayout } from './components/AuthLayout';
import { DepartmentFields } from './components/DepartmentFields';
import { InviteFields, type InviteRow } from './components/InviteFields';
import { SignupDone } from './components/SignupDone';
import { Stepper } from './components/Stepper';
import { useHodSignUp, useSubjects } from './hooks/useAuthActions';

const STEPS = ['Compte', 'Département', 'Enseignants'];
const TITLES: [string, string | undefined][] = [
  ['Créer mon', 'département'],
  ['Votre département', undefined],
  ['Invitez vos enseignants', undefined],
];
const SUBS = [
  'Pour les chefs de département, de toute matière et de tout établissement.',
  'Un département = un établissement + une matière. Ses données ne sont visibles que par ses membres.',
  'Chacun reçoit un lien pour choisir son mot de passe. Vous pourrez en inviter d’autres plus tard.',
];

export function SignupScreen() {
  const router = useRouter();
  const subjects = useSubjects();
  const { run, busy, error } = useHodSignUp();
  const [step, setStep] = useState(0);
  const [account, setAccount] = useState<AccountValue>({ fullName: '', email: '', password: '' });
  const [dep, setDep] = useState<NewDepartment>({
    schoolName: '',
    town: '',
    subjectId: 'svteehb',
    schoolYear: currentSchoolYear(),
  });
  const [invites, setInvites] = useState<InviteRow[]>([{ fullName: '', contact: '' }]);
  const [showErrors, setShowErrors] = useState(false);

  const accountErrors = fieldErrors(accountSchema, account);
  const depErrors = fieldErrors(departmentSchema, dep);
  const filled = invites.filter((r) => r.fullName.trim() || r.contact.trim());
  const inviteErrors: Record<number, string> = {};
  invites.forEach((r, i) => {
    if (!r.fullName.trim() && !r.contact.trim()) return;
    const c = contactSchema.safeParse(r.contact);
    if (r.fullName.trim().length < 3) inviteErrors[i] = 'Indiquez le nom de l’enseignant.';
    else if (!c.success) inviteErrors[i] = c.error.issues[0].message;
  });
  const stepErrors = [accountErrors, depErrors, inviteErrors][step];

  const next = async () => {
    if (Object.keys(stepErrors).length) return setShowErrors(true);
    setShowErrors(false);
    if (step < 2) return setStep(step + 1);
    const ok = await run({ ...account, department: dep, invites: filled });
    if (ok) setStep(3);
  };

  if (step === 3) {
    const subject = subjects.data?.find((s) => s.id === dep.subjectId)?.name ?? '';
    return (
      <AuthLayout title="" back={{ label: 'Accueil', href: '/' }}>
        <SignupDone
          title={`${subject} · ${dep.schoolName}, ${dep.town}`}
          invites={filled.length}
          onOpen={() => router.replace('/hod')}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={TITLES[step][0]}
      accent={TITLES[step][1]}
      sub={SUBS[step]}
      top={<Stepper steps={STEPS} current={step} />}
    >
      {step === 0 ? (
        <AccountFields value={account} onChange={setAccount} errors={showErrors ? accountErrors : {}} />
      ) : null}
      {step === 1 ? (
        subjects.data ? (
          <DepartmentFields
            value={dep}
            onChange={setDep}
            errors={showErrors ? depErrors : {}}
            subjects={subjects.data}
          />
        ) : (
          <LoadingState />
        )
      ) : null}
      {step === 2 ? (
        <InviteFields rows={invites} onChange={setInvites} errors={showErrors ? inviteErrors : {}} />
      ) : null}
      {error ? <Notice tone="error">{error}</Notice> : null}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
        {step > 0 ? <Button label="Retour" kind="outline" big onPress={() => setStep(step - 1)} /> : null}
        <Button
          label={step < 2 ? 'Continuer' : filled.length ? 'Envoyer et terminer' : 'Terminer sans inviter'}
          icon="arrowRight"
          big
          loading={busy}
          onPress={next}
          style={{ flex: 1, alignSelf: 'stretch' }}
        />
      </View>
    </AuthLayout>
  );
}
