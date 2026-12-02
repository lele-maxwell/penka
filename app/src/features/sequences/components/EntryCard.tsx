// One class in "Saisie": four counts and the optional average, typed in place, with the computed rate.
// Checks run as you type (évalués ≤ effectif, ≥ 10 ≤ évalués); the server checks again.
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import type { SchoolClass, SequenceResult } from '@/api';
import { rateColor } from '@/components/charts';
import { useToast } from '@/components/feedback/Toast';
import { Icon } from '@/components/icons/Icon';
import { AppText, Badge, Button, Card } from '@/components/ui';
import { pct } from '@/domain/rates';
import { parseCounts, toInput, type CountsInput } from '@/domain/sequence-form';
import { colors, ds, fontFamily } from '@/theme';

import { useSaveResult } from '../hooks/useSaveResult';

type Props = { cls: SchoolClass; sequence: number; existing?: SequenceResult; closed: boolean; i?: number };

const FIELDS: [keyof CountsInput, string][][] = [
  [
    ['evaluatedBoys', 'Évalués G'],
    ['evaluatedGirls', 'Évalués F'],
  ],
  [
    ['passedBoys', '≥ 10 G'],
    ['passedGirls', '≥ 10 F'],
  ],
];

export function EntryCard({ cls, sequence, existing, closed, i = 5 }: Props) {
  const toast = useToast();
  const save = useSaveResult();
  const [value, setValue] = useState<CountsInput>(() => toInput(existing));
  const parsed = parseCounts(value, cls);
  const filled = (['evaluatedBoys', 'evaluatedGirls', 'passedBoys', 'passedGirls'] as const).every(
    (k) => value[k].trim() !== '',
  );
  const errors = filled && !parsed.ok ? Object.values(parsed.errors) : [];
  const ready = filled && parsed.ok;
  const same = existing && JSON.stringify(toInput(existing)) === JSON.stringify(value);
  const rate = parsed.ok
    ? pct(
        parsed.counts.passedBoys + parsed.counts.passedGirls,
        parsed.counts.evaluatedBoys + parsed.counts.evaluatedGirls,
      )
    : null;

  const submit = async () => {
    if (!parsed.ok || closed) return;
    const saved = await save.run(cls.id, sequence, parsed.counts);
    if (saved) toast.show(`${cls.name} : résultats de la séquence ${sequence} enregistrés`);
  };

  const field = (k: keyof CountsInput, label: string) => (
    <View key={k} style={{ flex: 1 }}>
      <AppText weight="bold" color={colors.textSoft} style={{ fontSize: 12, marginBottom: 5 }}>
        {label}
      </AppText>
      <TextInput
        {...ds({ input: '1' })}
        accessibilityLabel={`${cls.name}, ${label}`}
        editable={!closed}
        value={value[k]}
        onChangeText={(v) => setValue({ ...value, [k]: v.replace(/[^0-9.,]/g, '') })}
        inputMode={k === 'average' ? 'decimal' : 'numeric'}
        placeholder="0"
        placeholderTextColor="#CBD5E1"
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 10,
          fontSize: 16,
          fontFamily: fontFamily.bold,
          color: colors.text,
          backgroundColor: closed ? colors.background : colors.white,
        }}
      />
    </View>
  );

  return (
    <Card i={i} style={{ flexGrow: 1, flexBasis: 320 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <AppText variant="h3" style={{ fontSize: 17 }}>
            {cls.name}
          </AppText>
          <AppText variant="small">{`Effectif : ${cls.boys} G · ${cls.girls} F`}</AppText>
        </View>
        {existing && same ? (
          <Badge label="Enregistré" tone="green" />
        ) : (
          <Badge label="À saisir" tone="amber" />
        )}
      </View>
      {FIELDS.map((row, r) => (
        <View key={r} style={{ flexDirection: 'row', gap: 10, marginTop: r ? 10 : 14 }}>
          {row.map(([k, l]) => field(k, l))}
        </View>
      ))}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10, alignItems: 'flex-end' }}>
        {field('average', 'Moyenne (facultatif)')}
        <View style={{ flex: 1, backgroundColor: '#F8FAFD', borderRadius: 10, padding: 10 }}>
          <AppText variant="small" style={{ fontSize: 11 }}>
            Taux calculé
          </AppText>
          <AppText
            mono
            weight="extrabold"
            color={ready && rate !== null ? rateColor(rate) : colors.muted}
            style={{ fontSize: 18 }}
          >
            {ready && rate !== null ? `${rate} %` : '—'}
          </AppText>
        </View>
      </View>
      {[...errors, ...(save.error ? [save.error] : [])].map((e) => (
        <View key={e} style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 10 }}>
          <Icon name="alert" size={15} color={colors.red} />
          <AppText weight="semibold" color={colors.red} style={{ fontSize: 13, flex: 1 }}>
            {e}
          </AppText>
        </View>
      ))}
      {!closed ? (
        <Button
          label={existing ? 'Mettre à jour' : 'Enregistrer'}
          small
          kind={ready && !same ? 'primary' : 'outline'}
          disabled={!ready || !!same}
          loading={save.saving}
          onPress={submit}
          style={{ marginTop: 14 }}
        />
      ) : null}
    </Card>
  );
}
