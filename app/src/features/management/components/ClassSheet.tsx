// Add or edit a class: name, level, class size (boys / girls), hours per week, teacher.
import { useState } from 'react';
import { View } from 'react-native';

import type { Level, Member, SchoolClass } from '@/api';
import { Sheet } from '@/components/feedback/Sheet';
import { useToast } from '@/components/feedback/Toast';
import { Notice, Select, TextField } from '@/components/ui';
import { LEVELS } from '@/domain/levels';

import { useClassActions } from '../hooks/useManagement';

type Props = { cls?: SchoolClass; members: Member[]; onClose: () => void };

const int = (s: string) => (/^\d+$/.test(s.trim()) ? Number(s) : NaN);

export function ClassSheet({ cls, members, onClose }: Props) {
  const toast = useToast();
  const { create, update } = useClassActions();
  const [name, setName] = useState(cls?.name ?? '');
  const [level, setLevel] = useState<Level>(cls?.level ?? '6e');
  const [boys, setBoys] = useState(cls ? String(cls.boys) : '');
  const [girls, setGirls] = useState(cls ? String(cls.girls) : '');
  const [hours, setHours] = useState(cls ? String(cls.hoursPerWeek) : '2');
  const [teacherId, setTeacherId] = useState(
    cls?.teacherId ?? members.find((m) => m.role === 'teacher')?.id ?? members[0]?.id ?? '',
  );
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    const input = { name, level, boys: int(boys), girls: int(girls), hoursPerWeek: int(hours), teacherId };
    if (name.trim().length < 2) return setError('Indiquez le nom de la classe.');
    if ([input.boys, input.girls, input.hoursPerWeek].some(Number.isNaN))
      return setError('Effectifs et heures : des nombres entiers.');
    setError(null);
    const saved = cls ? await update.run(cls.id, input) : await create.run(input);
    if (!saved) return;
    const teacher = members.find((m) => m.id === teacherId)?.fullName;
    toast.show(
      cls ? 'Classe mise à jour.' : `${saved.name} ajoutée et affectée à ${teacher}. Fiche ${level} chargée.`,
    );
    onClose();
  };

  return (
    <Sheet
      visible
      title={cls ? 'Modifier la classe' : 'Nouvelle classe'}
      onClose={onClose}
      primary={{
        label: cls ? 'Enregistrer' : 'Ajouter la classe',
        onPress: save,
        loading: create.saving || update.saving,
      }}
    >
      <TextField label="Nom de la classe" value={name} onChangeText={setName} placeholder="4e Espagnol 1" />
      <Select
        label="Niveau"
        options={LEVELS.map((l) => ({ key: l, label: l }))}
        value={level}
        onChange={setLevel}
      />
      <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
        <View style={{ flexGrow: 1, flexBasis: 120 }}>
          <TextField label="Garçons" value={boys} onChangeText={setBoys} numeric />
        </View>
        <View style={{ flexGrow: 1, flexBasis: 120 }}>
          <TextField label="Filles" value={girls} onChangeText={setGirls} numeric />
        </View>
        <View style={{ flexGrow: 1, flexBasis: 120 }}>
          <TextField label="Heures / semaine" value={hours} onChangeText={setHours} numeric />
        </View>
      </View>
      <Select
        label="Enseignant"
        options={members.map((m) => ({ key: m.id, label: m.fullName }))}
        value={teacherId}
        onChange={setTeacherId}
      />
      {error || create.error || update.error ? (
        <Notice tone="error">{error ?? create.error ?? update.error}</Notice>
      ) : null}
    </Sheet>
  );
}
