import { TextField } from '@/components/ui';

export type AccountValue = { fullName: string; email: string; password: string };

type Props = {
  value: AccountValue;
  onChange: (v: AccountValue) => void;
  errors: Partial<Record<keyof AccountValue, string>>;
};

export function AccountFields({ value, onChange, errors }: Props) {
  const set = (k: keyof AccountValue) => (v: string) => onChange({ ...value, [k]: v });
  return (
    <>
      <TextField
        label="Nom complet"
        value={value.fullName}
        onChangeText={set('fullName')}
        placeholder="NOM Prénom"
        autoComplete="name"
        error={errors.fullName}
      />
      <TextField
        label="Adresse e-mail"
        value={value.email}
        onChangeText={set('email')}
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
        error={errors.email}
      />
      <TextField
        label="Mot de passe"
        value={value.password}
        onChangeText={set('password')}
        secureTextEntry
        autoComplete="new-password"
        hint="8 caractères au moins."
        error={errors.password}
      />
    </>
  );
}
