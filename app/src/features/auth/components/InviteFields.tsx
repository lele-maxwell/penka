// Sign-up step 3: a short list of teachers to invite (name + e-mail or phone), each in a grey box.
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
import { AppText, Button, TextField } from '@/components/ui';
import { colors } from '@/theme';

export type InviteRow = { fullName: string; contact: string };

type Props = { rows: InviteRow[]; onChange: (rows: InviteRow[]) => void; errors: Record<number, string> };

export function InviteFields({ rows, onChange, errors }: Props) {
  const update = (i: number, patch: Partial<InviteRow>) =>
    onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <View style={{ gap: 10 }}>
      {rows.map((r, i) => (
        <View key={i} style={{ gap: 10, padding: 14, borderRadius: 14, backgroundColor: colors.background }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon
              name={r.contact.includes('@') || !r.contact ? 'mail' : 'phone'}
              size={15}
              color={colors.muted}
            />
            <AppText variant="label" style={{ flex: 1 }}>{`Enseignant ${i + 1}`}</AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Retirer l’enseignant ${i + 1}`}
              onPress={() => onChange(rows.filter((_, j) => j !== i))}
              hitSlop={10}
            >
              <Icon name="close" size={15} color={colors.muted} />
            </Pressable>
          </View>
          <TextField label="Nom" value={r.fullName} onChangeText={(v) => update(i, { fullName: v })} />
          <TextField
            label="E-mail ou téléphone"
            value={r.contact}
            onChangeText={(v) => update(i, { contact: v })}
            autoCapitalize="none"
            placeholder="enseignant@exemple.cm"
            error={errors[i]}
          />
        </View>
      ))}
      {rows.length === 0 ? <AppText variant="small">Aucune invitation pour l’instant.</AppText> : null}
      <Button
        label="Ajouter un enseignant"
        kind="outline"
        icon="plus"
        small
        onPress={() => onChange([...rows, { fullName: '', contact: '' }])}
      />
    </View>
  );
}
