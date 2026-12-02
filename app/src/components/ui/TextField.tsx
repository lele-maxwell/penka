import { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { colors, fontFamily, radius, touch } from '@/theme';

import { AppText } from './AppText';

type Props = Omit<TextInputProps, 'onChange'> & {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  error?: string | null;
  hint?: string;
  numeric?: boolean;
};

export function TextField({ label, error, hint, numeric, style, ...rest }: Props) {
  const [focus, setFocus] = useState(false);
  const border = error ? colors.red : focus ? colors.accent : colors.border;
  return (
    <View style={{ gap: 6 }}>
      <AppText variant="label" color={colors.textSoft}>
        {label}
      </AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        keyboardType={numeric ? 'number-pad' : rest.keyboardType}
        inputMode={numeric ? 'numeric' : rest.inputMode}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        {...rest}
        style={[
          {
            minHeight: touch,
            borderWidth: 1.5,
            borderColor: border,
            borderRadius: radius.md,
            paddingHorizontal: 14,
            backgroundColor: colors.white,
            color: colors.text,
            fontFamily: fontFamily.medium,
            fontSize: 15,
          },
          style,
        ]}
      />
      {error ? (
        <AppText variant="small" color={colors.red}>
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="small">{hint}</AppText>
      ) : null}
    </View>
  );
}
