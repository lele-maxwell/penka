// "/invitation/<code>": a teacher accepts the HOD's invitation and creates their access.
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText, Button, ErrorState, LoadingState, Notice } from '@/components/ui';
import { accountSchema, fieldErrors } from '@/domain/forms';
import { colors, radius } from '@/theme';

import { AccountFields, type AccountValue } from './components/AccountFields';
import { AuthLayout } from './components/AuthLayout';
import { useAcceptInvitation, useInvitation } from './hooks/useAuthActions';

export function InvitationScreen() {
  const { code = '' } = useLocalSearchParams<{ code: string }>();
  const router = useRouter();
  const invitation = useInvitation(code);
  const { run, busy, error } = useAcceptInvitation();
  const [account, setAccount] = useState<AccountValue | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  if (invitation.loading) return <AuthLayout title="Invitation">{<LoadingState />}</AuthLayout>;
  if (!invitation.data) {
    return (
      <AuthLayout title="Invitation">
        <ErrorState message={invitation.error ?? 'Invitation introuvable.'} />
        <Button label="Aller à la connexion" kind="secondary" onPress={() => router.replace('/connexion')} />
      </AuthLayout>
    );
  }

  const inv = invitation.data;
  const value = account ?? {
    fullName: inv.fullName,
    email: inv.contact.includes('@') ? inv.contact : '',
    password: '',
  };
  const errors = fieldErrors(accountSchema, value);

  const accept = async () => {
    if (Object.keys(errors).length) return setShowErrors(true);
    if (await run(inv.code, value)) router.replace('/enseignant');
  };

  return (
    <AuthLayout
      title="Rejoindre le département"
      sub={`${inv.hodName}, chef de département, vous invite à rejoindre :`}
    >
      <View
        style={{
          flexDirection: 'row',
          gap: 12,
          alignItems: 'center',
          padding: 14,
          borderRadius: radius.lg,
          backgroundColor: colors.light,
        }}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: radius.md,
            backgroundColor: colors.navy,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="building" size={18} color={colors.white} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="h3">{`${inv.department.schoolName} – ${inv.department.subjectName}`}</AppText>
          <AppText variant="small">{`${inv.department.town} · ${inv.department.schoolYear}`}</AppText>
        </View>
      </View>
      {inv.expired ? (
        <Notice tone="warning">
          Cette invitation a expiré. Demandez à votre chef de département de la renvoyer.
        </Notice>
      ) : (
        <>
          <AccountFields value={value} onChange={setAccount} errors={showErrors ? errors : {}} />
          {error ? <Notice tone="error">{error}</Notice> : null}
          <Button label="Activer mon accès" iconRight="arrowRight" loading={busy} onPress={accept} full />
        </>
      )}
    </AuthLayout>
  );
}
