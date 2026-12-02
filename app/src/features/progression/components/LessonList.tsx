// The class's national fiche, term by term. Each lesson can be ticked when it has been taught.
import { View } from 'react-native';

import type { NationalLesson } from '@/api';
import { AppText, Card, Checkbox } from '@/components/ui';
import { colors } from '@/theme';

type Props = {
  lessons: NationalLesson[];
  doneIds: Set<string>;
  expected: number;
  onToggle: (lessonId: string, done: boolean) => void;
  busy?: boolean;
};

export function LessonList({ lessons, doneIds, expected, onToggle, busy }: Props) {
  return (
    <View style={{ gap: 16 }}>
      {([1, 2, 3] as const).map((term) => {
        const list = lessons.filter((l) => l.term === term);
        if (!list.length) return null;
        const done = list.filter((l) => doneIds.has(l.id)).length;
        return (
          <Card key={term} pad={16}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: 6 }}>
              <AppText
                variant="h3"
                style={{ flex: 1 }}
                accessibilityRole="header"
              >{`Trimestre ${term}`}</AppText>
              <AppText variant="small">{`${done} / ${list.length}`}</AppText>
            </View>
            {list.map((l) => (
              <View
                key={l.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  borderTopWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <AppText
                  variant="small"
                  style={{ width: 26 }}
                  color={l.order <= expected ? colors.navy : colors.muted}
                  weight="bold"
                >
                  {l.order}
                </AppText>
                <View style={{ flex: 1 }}>
                  <Checkbox
                    label={l.title}
                    checked={doneIds.has(l.id)}
                    disabled={busy}
                    onChange={(v) => onToggle(l.id, v)}
                  />
                </View>
              </View>
            ))}
          </Card>
        );
      })}
    </View>
  );
}
