// Send (or send again) the invitation link to a teacher.
import { useState } from 'react';

import type { Invitation, Member } from '@/api';
import { Sheet } from '@/components/feedback/Sheet';
import { AppText, Notice, TextField } from '@/components/ui';
import { contactSchema } from '@/domain/forms';

import { useMemberActions } from '../hooks/useManagement';

export function InviteSheet({ member, onClose }: { member: Member; onClose: () => void }) {
  const { invite } = useMemberActions();
  const [contact, setContact] = useState(member.contact);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<Invitation | null>(null);

  const send = async () => {
    const c = contactSchema.safeParse(contact);
    if (!c.success) return setError(c.error.issues[0].message);
    setError(null);
    const inv = await invite.run(member.id, contact);
    if (inv) setSent(inv);
  };

  if (sent) {
    return (
      <Sheet
        visible
        title="Invitation envoyée"
        onClose={onClose}
        primary={{ label: 'Terminé', onPress: onClose }}
      >
        <Notice tone="success">{`${member.fullName} reçoit un lien pour activer son accès. Il est valable 7 jours.`}</Notice>
        <AppText variant="small">{`Lien (version de démonstration, aucun message réel n’est envoyé) : /invitation/${sent.code}`}</AppText>
      </Sheet>
    );
  }
  return (
    <Sheet
      visible
      title={member.status === 'invited' ? 'Relancer l’invitation' : `Inviter ${member.fullName}`}
      onClose={onClose}
      primary={{ label: 'Envoyer l’invitation', onPress: send, loading: invite.saving }}
    >
      <AppText>{`${member.fullName} recevra un lien pour choisir son mot de passe et retrouver ses classes.`}</AppText>
      <TextField
        label="E-mail ou téléphone"
        value={contact}
        onChangeText={setContact}
        autoCapitalize="none"
        error={error}
      />
      {invite.error ? <Notice tone="error">{invite.error}</Notice> : null}
    </Sheet>
  );
}
