// Classes of the department and who teaches each one.
import { useState } from 'react';
import { View } from 'react-native';

import type { Member, SchoolClass } from '@/api';
import { useToast } from '@/components/feedback/Toast';
import { AppText, Button, Card, Chips } from '@/components/ui';
import { LEVELS } from '@/domain/levels';
import { colors } from '@/theme';

import { useClassActions } from '../hooks/useManagement';

import { ClassSheet } from './ClassSheet';
import { ConfirmSheet } from './ConfirmSheet';

type Sheet = { kind: 'add' } | { kind: 'edit' | 'remove'; cls: SchoolClass } | null;

export function ClassesTab({ classes, members }: { classes: SchoolClass[]; members: Member[] }) {
  const [sheet, setSheet] = useState<Sheet>(null);
  const [level, setLevel] = useState('all');
  const { remove } = useClassActions();
  const toast = useToast();
  const shown = classes.filter((c) => level === 'all' || c.level === level);
  const levels = LEVELS.filter((l) => classes.some((c) => c.level === l));

  return (
    <View style={{ gap: 12 }}>
      <Button
        label="Ajouter une classe"
        icon="plus"
        small
        onPress={() => setSheet({ kind: 'add' })}
        style={{ alignSelf: 'flex-start' }}
      />
      <Chips
        items={[{ key: 'all', label: 'Toutes' }, ...levels.map((l) => ({ key: l, label: l }))]}
        value={level}
        onChange={setLevel}
      />
      <Card pad={8}>
        {shown.map((c, i) => (
          <View
            key={c.id}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              padding: 10,
              borderTopWidth: i ? 1 : 0,
              borderColor: colors.border,
              flexWrap: 'wrap',
            }}
          >
            <View style={{ flexGrow: 1, flexBasis: 160 }}>
              <AppText variant="h3">{c.name}</AppText>
              <AppText variant="small">{`${c.boys} G · ${c.girls} F · ${c.hoursPerWeek} h/sem. · ${members.find((m) => m.id === c.teacherId)?.fullName ?? '—'}`}</AppText>
            </View>
            <Button
              label="Modifier"
              kind="secondary"
              icon="edit"
              small
              onPress={() => setSheet({ kind: 'edit', cls: c })}
            />
            <Button
              label="Supprimer"
              kind="danger"
              icon="trash"
              small
              onPress={() => setSheet({ kind: 'remove', cls: c })}
            />
          </View>
        ))}
        {!shown.length ? <AppText style={{ padding: 12 }}>Aucune classe.</AppText> : null}
      </Card>
      {sheet?.kind === 'add' ? <ClassSheet members={members} onClose={() => setSheet(null)} /> : null}
      {sheet?.kind === 'edit' ? (
        <ClassSheet cls={sheet.cls} members={members} onClose={() => setSheet(null)} />
      ) : null}
      {sheet?.kind === 'remove' ? (
        <ConfirmSheet
          title="Supprimer la classe"
          text={`La classe ${sheet.cls.name}, sa progression et ses résultats seront supprimés.`}
          confirm="Supprimer"
          busy={remove.saving}
          error={remove.error}
          onClose={() => setSheet(null)}
          onConfirm={async () => {
            if (await remove.run(sheet.cls.id)) {
              toast.show('Classe supprimée.');
              setSheet(null);
            }
          }}
        />
      ) : null}
    </View>
  );
}
