// Teachers of the department: access status, classes, invite, edit, remove. One row each; tap to open.
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { Member, SchoolClass } from '@/api';
import { useToast } from '@/components/feedback/Toast';
import { Icon } from '@/components/icons/Icon';
import { AppText, Badge, Button, Card, initialsOf, type Tone } from '@/components/ui';
import { colors, ds } from '@/theme';

import { useMemberActions } from '../hooks/useManagement';

import { ConfirmSheet } from './ConfirmSheet';
import { InviteSheet } from './InviteSheet';
import { MemberSheet } from './MemberSheet';

const ACCESS: Record<Member['status'], { label: string; tone: Tone; dot: string; short: string }> = {
  active: { label: 'Accès actif', tone: 'green', dot: colors.green, short: '' },
  invited: { label: 'Invitation envoyée', tone: 'amber', dot: colors.amberSolid, short: ' · En attente' },
  not_invited: { label: 'Non invité', tone: 'grey', dot: colors.total, short: ' · Non invité' },
};

type Sheet = { kind: 'add' } | { kind: 'edit' | 'invite' | 'remove'; member: Member } | null;

export function MembersTab({
  members,
  classes,
  onAssign,
}: {
  members: Member[];
  classes: SchoolClass[];
  onAssign: () => void;
}) {
  const [sheet, setSheet] = useState<Sheet>(null);
  const [open, setOpen] = useState<string | null>(null);
  const { remove } = useMemberActions();
  const toast = useToast();
  const count = (s: Member['status']) => members.filter((m) => m.status === s).length;
  return (
    <View style={{ gap: 12 }}>
      <Button label="Ajouter un enseignant" icon="plus" small onPress={() => setSheet({ kind: 'add' })} />
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Badge label={`${count('active')} accès actif${count('active') > 1 ? 's' : ''}`} tone="green" dot />
        <Badge label={`${count('invited')} en attente`} tone="amber" dot />
        <Badge
          label={`${count('not_invited')} non invité${count('not_invited') > 1 ? 's' : ''}`}
          tone="grey"
          dot
        />
      </View>
      <Card pad={0} i={3} style={{ overflow: 'hidden' }}>
        {members.map((m, i) => {
          const own = classes.filter((c) => c.teacherId === m.id);
          const hours = own.reduce((s, c) => s + c.hoursPerWeek, 0);
          const acc = ACCESS[m.status];
          const on = open === m.id;
          return (
            <View
              key={m.id}
              style={{
                borderTopWidth: i ? 1 : 0,
                borderColor: colors.border,
                backgroundColor: on ? '#FAFBFD' : colors.white,
              }}
            >
              <Pressable
                {...ds({ row: '1' })}
                accessibilityRole="button"
                accessibilityState={{ expanded: on }}
                accessibilityLabel={`${m.fullName}, ${on ? 'masquer' : 'voir'} le détail`}
                onPress={() => setOpen(on ? null : m.id)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  minHeight: 64,
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: on ? colors.navy : colors.light,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AppText
                    weight="extrabold"
                    color={on ? colors.white : colors.navy}
                    style={{ fontSize: 13 }}
                  >
                    {initialsOf(m.fullName)}
                  </AppText>
                  <View
                    style={{
                      position: 'absolute',
                      right: -1,
                      bottom: -1,
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: acc.dot,
                      borderWidth: 2,
                      borderColor: colors.white,
                    }}
                  />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <AppText weight="bold" color={colors.text} style={{ fontSize: 15 }} numberOfLines={1}>
                    {m.fullName}
                  </AppText>
                  <AppText color={colors.muted} style={{ fontSize: 12.5, marginTop: 2 }} numberOfLines={1}>
                    {`${own.length} classe${own.length > 1 ? 's' : ''}${m.role === 'hod' ? ' · Chef de département' : ''}${acc.short}`}
                  </AppText>
                </View>
                <View style={{ transform: [{ rotate: on ? '90deg' : '0deg' }] }}>
                  <Icon name="arrowRight" size={16} color={colors.muted} />
                </View>
              </Pressable>
              {on ? (
                <View {...ds({ a: 'fade' })} style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      backgroundColor: colors.white,
                      borderWidth: 1,
                      borderColor: colors.border,
                      borderRadius: 12,
                      paddingVertical: 10,
                    }}
                  >
                    {[
                      ['Grade', m.grade || '—'],
                      ['Classes', String(own.length)],
                      ['Heures/sem.', `${hours} h`],
                    ].map(([l, v], j) => (
                      <View
                        key={l}
                        style={{
                          flex: 1,
                          alignItems: 'center',
                          borderLeftWidth: j ? 1 : 0,
                          borderColor: colors.border,
                        }}
                      >
                        <AppText weight="extrabold" color={colors.text} style={{ fontSize: 15 }}>
                          {v}
                        </AppText>
                        <AppText color={colors.muted} style={{ fontSize: 11, marginTop: 1 }}>
                          {l}
                        </AppText>
                      </View>
                    ))}
                  </View>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                    {own.length ? (
                      own.map((c) => (
                        <View
                          key={c.id}
                          style={{
                            backgroundColor: colors.mutedBg,
                            borderRadius: 8,
                            paddingHorizontal: 9,
                            paddingVertical: 4,
                          }}
                        >
                          <AppText weight="semibold" color={colors.textSoft} style={{ fontSize: 12 }}>
                            {c.name}
                          </AppText>
                        </View>
                      ))
                    ) : (
                      <Pressable accessibilityRole="link" onPress={onAssign} style={{ flexShrink: 1 }}>
                        <AppText
                          weight="semibold"
                          color={colors.amber}
                          style={{ fontSize: 12.5, lineHeight: 18 }}
                        >
                          Aucune classe pour l’instant · Affecter des classes
                        </AppText>
                      </Pressable>
                    )}
                  </View>
                  <View style={{ marginTop: 12 }}>
                    <Badge label={acc.label} tone={acc.tone} dot />
                    {m.contact ? (
                      <AppText color={colors.muted} style={{ fontSize: 11.5, marginTop: 4 }}>
                        {m.status === 'invited' && m.invitedOn
                          ? `Le ${new Date(m.invitedOn).toLocaleDateString('fr-FR')} · ${m.contact}`
                          : m.contact}
                      </AppText>
                    ) : null}
                  </View>
                  {m.role !== 'hod' ? (
                    <View style={{ flexDirection: 'row', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                      {m.status !== 'active' ? (
                        <Button
                          label={m.status === 'invited' ? 'Relancer' : 'Inviter'}
                          small
                          icon="send"
                          onPress={() => setSheet({ kind: 'invite', member: m })}
                        />
                      ) : null}
                      <Button
                        label="Modifier"
                        small
                        kind="outline"
                        icon="edit"
                        onPress={() => setSheet({ kind: 'edit', member: m })}
                      />
                      <Button
                        label="Retirer"
                        small
                        kind="danger"
                        icon="trash"
                        onPress={() => setSheet({ kind: 'remove', member: m })}
                      />
                    </View>
                  ) : null}
                </View>
              ) : null}
            </View>
          );
        })}
      </Card>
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
