// Add or edit a teacher of the department.
import { useState } from 'react';

import type { Member } from '@/api';
import { Sheet } from '@/components/feedback/Sheet';
import { useToast } from '@/components/feedback/Toast';
import { Checkbox, Notice, Select, TextField } from '@/components/ui';
import { contactSchema } from '@/domain/forms';

import { useMemberActions } from '../hooks/useManagement';

const GRADES = ['PLEG', 'PCEG', 'PLET', 'PCET', 'Vacataire'];

export function MemberSheet({ member, onClose }: { member?: Member; onClose: () => void }) {
  const toast = useToast();
  const actions = useMemberActions();
  const [fullName, setFullName] = useState(member?.fullName ?? '');
  const [grade, setGrade] = useState(member?.grade || 'PLEG');
  const [contact, setContact] = useState(member?.contact ?? '');
  const [invite, setInvite] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const busy = actions.add.saving || actions.update.saving || actions.invite.saving;

  const save = async () => {
    if (fullName.trim().length < 3) return setError('Indiquez le nom de l’enseignant.');
    if (contact.trim() && !contactSchema.safeParse(contact).success)
      return setError('Contact : adresse e-mail ou numéro de téléphone valide.');
    setError(null);
    const input = { fullName, grade, contact };
    if (member) {
      if (await actions.update.run(member.id, input)) toast.show('Enseignant mis à jour.');
      return onClose();
    }
    const added = await actions.add.run(input);
    if (!added) return;
    if (invite && contact.trim() && (await actions.invite.run(added.id, contact)))
      toast.show(`${added.fullName} ajouté. Invitation envoyée.`);
    else toast.show(`${added.fullName} ajouté. Affectez-lui ses classes.`);
    onClose();
  };

  const apiError = actions.add.error ?? actions.update.error ?? actions.invite.error;
  return (
    <Sheet
      visible
      title={member ? 'Modifier l’enseignant' : 'Nouvel enseignant'}
      onClose={onClose}
      primary={{ label: member ? 'Enregistrer' : 'Ajouter', onPress: save, loading: busy }}
    >
      <TextField label="Nom complet" value={fullName} onChangeText={setFullName} placeholder="NOM Prénom" />
      <Select
        label="Grade"
        options={GRADES.map((g) => ({ key: g, label: g }))}
        value={grade}
        onChange={setGrade}
      />
      <TextField
        label="E-mail ou téléphone"
        value={contact}
        onChangeText={setContact}
        autoCapitalize="none"
        hint="Pour envoyer l’invitation."
      />
      {!member ? (
        <Checkbox label="Envoyer l’invitation dès l’ajout" checked={invite} onChange={setInvite} />
      ) : null}
      {error || apiError ? <Notice tone="error">{error ?? apiError}</Notice> : null}
    </Sheet>
  );
}
