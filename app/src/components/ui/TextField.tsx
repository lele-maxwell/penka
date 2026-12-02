import { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { colors, ds, fontFamily, touch } from '@/theme';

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
  const border = error ? colors.red : focus ? colors.navy : colors.border;
  return (
    <View style={{ gap: 7 }}>
      <AppText variant="label">
        {label}
      </AppText>
      <TextInput
        {...ds({ input: '1' })}
        accessibilityLabel={label}
        placeholderTextColor={colors.placeholder}
        keyboardType={numeric ? 'number-pad' : rest.keyboardType}
        inputMode={numeric ? 'numeric' : rest.inputMode}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        {...rest}
        style={[
          {
            minHeight: touch,
            borderWidth: 1,
            borderColor: border,
            borderRadius: 14,
            paddingHorizontal: 14,
            paddingVertical: 12,
            backgroundColor: colors.white,
            color: colors.text,
            fontFamily: fontFamily.medium,
            fontSize: 14.5,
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
