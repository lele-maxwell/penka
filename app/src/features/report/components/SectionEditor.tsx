// One section of the report: the system's draft, editable by the HOD.
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { AppText, Badge, Button, Card } from '@/components/ui';
import { colors, fontFamily, radius } from '@/theme';

type Props = { title: string; text: string; edited: boolean; onSave: (t: string) => void };

export function SectionEditor({ title, text, edited, onSave }: Props) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <Card style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <AppText variant="h3" style={{ flex: 1 }} accessibilityRole="header">
          {title}
        </AppText>
        <Badge
          label={edited ? 'Modifié par vous' : 'Rédigé par le système'}
          tone={edited ? 'green' : 'navy'}
        />
      </View>
      {draft === null ? (
        <>
          <AppText style={{ lineHeight: 23 }}>{text}</AppText>
          <Button
            label="Modifier"
            kind="ghost"
            icon="edit"
            small
            onPress={() => setDraft(text)}
            style={{ alignSelf: 'flex-start' }}
          />
        </>
      ) : (
        <>
          <TextInput
            accessibilityLabel={title}
            multiline
            value={draft}
            onChangeText={setDraft}
            style={{
              minHeight: 120,
              borderWidth: 1.5,
              borderColor: colors.accent,
              borderRadius: radius.md,
              padding: 12,
              fontFamily: fontFamily.regular,
              fontSize: 14,
              color: colors.text,
              textAlignVertical: 'top',
            }}
          />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button label="Annuler" kind="secondary" small onPress={() => setDraft(null)} />
            <Button
              label="Enregistrer"
              small
              onPress={() => {
                onSave(draft);
                setDraft(null);
              }}
            />
          </View>
        </>
      )}
    </Card>
  );
}
