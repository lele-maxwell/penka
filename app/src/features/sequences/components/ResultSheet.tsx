// Panel to enter or correct one class's counts for one séquence.
import { useState } from 'react';

import type { SchoolClass, SequenceResult } from '@/api';
import { Sheet } from '@/components/feedback/Sheet';
import { useToast } from '@/components/feedback/Toast';
import { AppText, Notice } from '@/components/ui';
import { parseCounts, toInput, type CountsInput } from '@/domain/sequence-form';

import { useSaveResult } from '../hooks/useSaveResult';

import { CountsForm } from './CountsForm';
import { RatePreview } from './RatePreview';

type Props = { cls: SchoolClass; sequence: number; existing?: SequenceResult; onClose: () => void };

export function ResultSheet({ cls, sequence, existing, onClose }: Props) {
  const toast = useToast();
  const save = useSaveResult();
  const [value, setValue] = useState<CountsInput>(() => toInput(existing));
  const [errors, setErrors] = useState<Partial<Record<keyof CountsInput, string>>>({});

  const submit = async () => {
    const parsed = parseCounts(value, cls);
    if (!parsed.ok) return setErrors(parsed.errors);
    setErrors({});
    const saved = await save.run(cls.id, sequence, parsed.counts);
    if (saved) {
      toast.show(`Résultats de la séquence ${sequence} enregistrés pour ${cls.name}.`);
      onClose();
    }
  };

  return (
    <Sheet
      visible
      title={`${cls.name} · Séquence ${sequence}`}
      onClose={onClose}
      primary={{ label: 'Enregistrer', onPress: submit, loading: save.saving }}
    >
      <AppText>Saisissez les effectifs de la classe. Penka calcule les taux de réussite.</AppText>
      <CountsForm value={value} onChange={setValue} errors={errors} size={cls} />
      <RatePreview value={value} />
      {existing ? <AppText variant="small">{`Dernière saisie par ${existing.updatedBy}.`}</AppText> : null}
      {save.error ? <Notice tone="error">{save.error}</Notice> : null}
    </Sheet>
  );
}
