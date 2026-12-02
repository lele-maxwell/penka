// Sign-up step 3: a short list of teachers to invite (name + e-mail or phone).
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
    <View style={{ gap: 14 }}>
      {rows.map((r, i) => (
        <View key={i} style={{ gap: 8, paddingBottom: 14, borderBottomWidth: 1, borderColor: colors.border }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <AppText variant="label" style={{ flex: 1 }}>{`Enseignant ${i + 1}`}</AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Retirer l’enseignant ${i + 1}`}
              onPress={() => onChange(rows.filter((_, j) => j !== i))}
              hitSlop={10}
            >
              <Icon name="close" size={16} color={colors.muted} />
            </Pressable>
          </View>
          <TextField label="Nom" value={r.fullName} onChangeText={(v) => update(i, { fullName: v })} />
          <TextField
            label="E-mail ou téléphone"
            value={r.contact}
            onChangeText={(v) => update(i, { contact: v })}
            autoCapitalize="none"
            error={errors[i]}
          />
        </View>
      ))}
      <Button
        label="Ajouter un enseignant"
        kind="secondary"
        icon="plus"
        small
        onPress={() => onChange([...rows, { fullName: '', contact: '' }])}
        style={{ alignSelf: 'flex-start' }}
      />
    </View>
  );
}
