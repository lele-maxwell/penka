// Teachers of the department: access status, classes, invite, edit, remove.
import { useState } from 'react';
import { View } from 'react-native';

import type { Member, SchoolClass } from '@/api';
import { useToast } from '@/components/feedback/Toast';
import { AppText, Avatar, Badge, Button, Card, type Tone } from '@/components/ui';
import { colors } from '@/theme';

import { useMemberActions } from '../hooks/useManagement';

import { ConfirmSheet } from './ConfirmSheet';
import { InviteSheet } from './InviteSheet';
import { MemberSheet } from './MemberSheet';

const ACCESS: Record<Member['status'], { label: string; tone: Tone }> = {
  active: { label: 'Accès actif', tone: 'green' },
  invited: { label: 'Invitation envoyée', tone: 'amber' },
  not_invited: { label: 'Non invité', tone: 'grey' },
};

type Sheet = { kind: 'add' } | { kind: 'edit' | 'invite' | 'remove'; member: Member } | null;

export function MembersTab({ members, classes }: { members: Member[]; classes: SchoolClass[] }) {
  const [sheet, setSheet] = useState<Sheet>(null);
  const { remove } = useMemberActions();
  const toast = useToast();
  return (
    <View style={{ gap: 12 }}>
      <Button
        label="Ajouter un enseignant"
        icon="plus"
        small
        onPress={() => setSheet({ kind: 'add' })}
        style={{ alignSelf: 'flex-start' }}
      />
      {members.map((m) => {
        const own = classes.filter((c) => c.teacherId === m.id);
        return (
          <Card key={m.id} pad={16} style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <Avatar name={m.fullName} />
              <View style={{ flex: 1 }}>
                <AppText variant="h3">{m.fullName}</AppText>
                <AppText variant="small">
                  {[m.grade, m.role === 'hod' ? 'Chef de département' : null, m.contact]
                    .filter(Boolean)
                    .join(' · ')}
                </AppText>
              </View>
              <Badge label={ACCESS[m.status].label} tone={ACCESS[m.status].tone} dot />
            </View>
            <AppText variant="small" color={own.length ? colors.textSoft : colors.amber}>
              {own.length ? `Classes : ${own.map((c) => c.name).join(', ')}` : 'Aucune classe affectée.'}
            </AppText>
            {m.role !== 'hod' ? (
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                {m.status !== 'active' ? (
                  <Button
                    label={m.status === 'invited' ? 'Relancer' : 'Inviter'}
                    icon="send"
                    small
                    onPress={() => setSheet({ kind: 'invite', member: m })}
                  />
                ) : null}
                <Button
                  label="Modifier"
                  kind="secondary"
                  icon="edit"
                  small
                  onPress={() => setSheet({ kind: 'edit', member: m })}
                />
                <Button
                  label="Retirer"
                  kind="danger"
                  icon="trash"
                  small
                  onPress={() => setSheet({ kind: 'remove', member: m })}
                />
              </View>
            ) : null}
          </Card>
        );
      })}
      {sheet?.kind === 'add' ? <MemberSheet onClose={() => setSheet(null)} /> : null}
      {sheet?.kind === 'edit' ? <MemberSheet member={sheet.member} onClose={() => setSheet(null)} /> : null}
      {sheet?.kind === 'invite' ? <InviteSheet member={sheet.member} onClose={() => setSheet(null)} /> : null}
      {sheet?.kind === 'remove' ? (
        <ConfirmSheet
          title="Retirer l’enseignant"
          text={`${sheet.member.fullName} n’aura plus accès au département. Ses saisies passées restent dans l’historique.`}
          confirm="Retirer"
          busy={remove.saving}
          error={remove.error}
          onClose={() => setSheet(null)}
          onConfirm={async () => {
            if (await remove.run(sheet.member.id)) {
              toast.show('Enseignant retiré du département.');
              setSheet(null);
            }
          }}
        />
      ) : null}
    </View>
  );
}
