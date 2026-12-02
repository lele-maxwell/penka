// One written section of the report: the system's draft, which the HOD can edit in place.
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { colors, fontFamily } from '@/theme';

import { Heading } from './Paper';

type Props = { n: string; title: string; text: string; edited: boolean; onSave: (t: string) => void };

export function SectionEditor({ n, title, text, edited, onSave }: Props) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <View>
      <Heading n={n} title={title.toUpperCase()} source="system" edited={edited} />
      {draft === null ? (
        <>
          {text.split('\n').map((p, i) => (
            <AppText key={i} color={colors.text} style={{ lineHeight: 22, marginBottom: 8 }}>
              {p}
            </AppText>
          ))}
          <Button label="Modifier" kind="outline" icon="edit" small onPress={() => setDraft(text)} />
        </>
      ) : (
        <>
          <TextInput
            accessibilityLabel={title}
            multiline
            value={draft}
            onChangeText={setDraft}
            style={{
              minHeight: 140,
              borderWidth: 1,
              borderColor: colors.accent,
              borderRadius: 10,
              padding: 12,
              fontFamily: fontFamily.regular,
              fontSize: 14,
              lineHeight: 22,
              color: colors.text,
              textAlignVertical: 'top',
            }}
          />
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <Button label="Annuler" kind="outline" small onPress={() => setDraft(null)} />
            <Button
              label="Terminer"
              small
              icon="check"
              onPress={() => {
                onSave(draft);
                setDraft(null);
              }}
            />
          </View>
        </>
      )}
    </View>
  );
}
