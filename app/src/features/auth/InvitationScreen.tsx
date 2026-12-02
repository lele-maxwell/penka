// "/invitation/<code>": a teacher accepts the HOD's invitation and creates their access.
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText, Button, ErrorState, LoadingState, Notice } from '@/components/ui';
import { accountSchema, fieldErrors } from '@/domain/forms';
import { anim, colors } from '@/theme';

import { AccountFields, type AccountValue } from './components/AccountFields';
import { AuthLayout } from './components/AuthLayout';
import { useAcceptInvitation, useInvitation } from './hooks/useAuthActions';

const BACK = { label: 'Connexion', href: '/connexion' };

export function InvitationScreen() {
  const { code = '' } = useLocalSearchParams<{ code: string }>();
  const router = useRouter();
  const invitation = useInvitation(code);
  const { run, busy, error } = useAcceptInvitation();
  const [account, setAccount] = useState<AccountValue | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  if (invitation.loading) {
    return (
      <AuthLayout title="Invitation" back={BACK}>
        <LoadingState />
      </AuthLayout>
    );
  }
  if (!invitation.data) {
    return (
      <AuthLayout title="Invitation" back={BACK}>
        <ErrorState message={invitation.error ?? 'Invitation introuvable.'} />
        <Button label="Aller à la connexion" kind="outline" onPress={() => router.replace('/connexion')} />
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
  const firstName = inv.fullName.split(' ').slice(1).join(' ') || inv.fullName;

  const accept = async () => {
    if (Object.keys(errors).length) return setShowErrors(true);
    if (await run(inv.code, value)) router.replace('/enseignant');
  };

  return (
    <AuthLayout
      title="Bienvenue,"
      accent={firstName}
      sub={`${inv.hodName}, chef de département, vous invite à rejoindre :`}
      back={BACK}
      top={
        <View
          {...anim('fade')}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 11,
              backgroundColor: colors.light,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="mail" size={18} color={colors.navy} />
          </View>
          <AppText variant="small" style={{ flex: 1 }}>{`Invitation envoyée à ${inv.contact}`}</AppText>
        </View>
      }
    >
      <View
        style={{
          padding: 14,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.background,
          flexDirection: 'row',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 11,
            backgroundColor: colors.navy,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="building" size={18} color={colors.white} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText
            weight="bold"
            color={colors.text}
            style={{ fontSize: 15 }}
          >{`Département ${inv.department.subjectName}`}</AppText>
          <AppText color={colors.muted} style={{ fontSize: 13, marginTop: 2 }}>
            {`${inv.department.schoolName}, ${inv.department.town} · ${inv.department.schoolYear}`}
          </AppText>
        </View>
        <AppText weight="bold" color={colors.accent} style={{ fontSize: 12 }}>
          Enseignant
        </AppText>
      </View>
      {inv.expired ? (
        <Notice tone="warning">
          Cette invitation a expiré. Demandez à votre chef de département de la renvoyer.
        </Notice>
      ) : (
        <>
          <AccountFields value={value} onChange={setAccount} errors={showErrors ? errors : {}} />
          {error ? <Notice tone="error">{error}</Notice> : null}
          <Button
            label="Rejoindre le département"
            big
            full
            icon="arrowRight"
            loading={busy}
            onPress={accept}
            style={{ marginTop: 8 }}
          />
          <AppText variant="small">
            Vous êtes déjà dans un autre département ? Le même compte suffit : vous passerez de l’un à l’autre
            depuis le menu.
          </AppText>
        </>
      )}
    </AuthLayout>
  );
}
