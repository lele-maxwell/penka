// Classes of the department and who teaches each one. Tap a class to edit it.
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import type { Member, SchoolClass } from '@/api';
import { useToast } from '@/components/feedback/Toast';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button, Card } from '@/components/ui';
import { LEVELS } from '@/domain/levels';
import { colors, ds } from '@/theme';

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
      <Button label="Ajouter une classe" icon="plus" small onPress={() => setSheet({ kind: 'add' })} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {[{ key: 'all', label: 'Tous' }, ...levels.map((l) => ({ key: l, label: l }))].map((it) => {
          const on = level === it.key;
          return (
            <Pressable
              key={it.key}
              {...ds({ press: '1' })}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => setLevel(it.key)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 999,
                backgroundColor: on ? colors.navy : colors.mutedBg,
              }}
            >
              <AppText weight="semibold" color={on ? colors.white : colors.textSoft} style={{ fontSize: 13 }}>
                {it.label}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>
      <Card pad={0} i={3} style={{ overflow: 'hidden' }}>
        {shown.map((c, i) => (
          <View
            key={c.id}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderTopWidth: i ? 1 : 0,
              borderColor: colors.border,
            }}
          >
            <Pressable
              {...ds({ row: '1' })}
              accessibilityRole="button"
              accessibilityLabel={`Modifier ${c.name}`}
              onPress={() => setSheet({ kind: 'edit', cls: c })}
              style={{
                flex: 1,
                paddingHorizontal: 16,
                paddingVertical: 13,
                minHeight: 60,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 44,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: colors.mutedBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AppText weight="extrabold" color={colors.navy} style={{ fontSize: 12 }}>
                  {c.level}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText weight="bold" color={colors.text} style={{ fontSize: 15 }}>
                  {c.name}
                </AppText>
                <AppText color={colors.muted} style={{ fontSize: 12.5, marginTop: 2 }}>
                  {`${members.find((m) => m.id === c.teacherId)?.fullName ?? '—'} · ${c.boys + c.girls} élèves · ${c.hoursPerWeek} h/sem`}
                </AppText>
              </View>
              <Icon name="edit" size={15} color={colors.muted} />
            </Pressable>
            <Pressable
              {...ds({ press: '1' })}
              accessibilityRole="button"
              accessibilityLabel={`Supprimer ${c.name}`}
              onPress={() => setSheet({ kind: 'remove', cls: c })}
              style={{ padding: 16 }}
            >
              <Icon name="trash" size={15} color={colors.muted} />
            </Pressable>
          </View>
        ))}
        {!shown.length ? <AppText style={{ padding: 18 }}>Aucune classe à ce niveau.</AppText> : null}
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
