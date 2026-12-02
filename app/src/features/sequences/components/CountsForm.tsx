// The four class counts (évalués G/F, ≥ 10 G/F) and an optional class average. No student names.
import { View } from 'react-native';

import { TextField } from '@/components/ui';
import type { CountsInput } from '@/domain/sequence-form';

type Props = {
  value: CountsInput;
  onChange: (v: CountsInput) => void;
  errors: Partial<Record<keyof CountsInput, string>>;
  size: { boys: number; girls: number };
};

export function CountsForm({ value, onChange, errors, size }: Props) {
  const field = (k: keyof CountsInput, label: string, hint?: string) => (
    <View style={{ flexGrow: 1, flexBasis: 140 }}>
      <TextField
        label={label}
        value={value[k]}
        onChangeText={(v) => onChange({ ...value, [k]: v })}
        numeric={k !== 'average'}
        inputMode={k === 'average' ? 'decimal' : undefined}
        hint={hint}
        error={errors[k]}
      />
    </View>
  );
  return (
    <View style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {field('evaluatedBoys', 'Garçons évalués', `Effectif : ${size.boys}`)}
        {field('evaluatedGirls', 'Filles évaluées', `Effectif : ${size.girls}`)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {field('passedBoys', 'Garçons ≥ 10')}
        {field('passedGirls', 'Filles ≥ 10')}
      </View>
      {field('average', 'Moyenne de la classe (facultatif)', 'Sur 20, par exemple 10,5')}
    </View>
  );
}
