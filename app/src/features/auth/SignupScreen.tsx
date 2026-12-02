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
import { Stepper } from './components/Stepper';
import { useHodSignUp, useSubjects } from './hooks/useAuthActions';

const STEPS = ['Votre compte', 'Votre département', 'Vos enseignants'];
const TITLES = ['Créez votre compte', 'Créez votre département', 'Invitez vos enseignants'];
const SUBS = [
  'Vous serez le chef de ce département.',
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
    if (ok) router.replace('/hod');
  };

  return (
    <AuthLayout title={TITLES[step]} sub={SUBS[step]} wide>
      <Stepper steps={STEPS} current={step} />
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
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <Button
          label={step === 0 ? 'Annuler' : 'Retour'}
          kind="secondary"
          icon={step === 0 ? undefined : 'arrowLeft'}
          onPress={() => (step === 0 ? router.replace('/') : setStep(step - 1))}
        />
        <Button
          label={step < 2 ? 'Continuer' : filled.length ? 'Envoyer et terminer' : 'Terminer sans inviter'}
          iconRight={step < 2 ? 'arrowRight' : 'check'}
          loading={busy}
          onPress={next}
        />
      </View>
    </AuthLayout>
  );
}
