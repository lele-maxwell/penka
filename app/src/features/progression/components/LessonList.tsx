// The class's national fiche: one row per lesson, a square to tick it, "En retard" when it should be done.
import { Pressable, View, type PressableStateCallbackType } from 'react-native';

import type { NationalLesson } from '@/api';
import { Icon } from '@/components/icons/Icon';
import { AppText, Badge, Card } from '@/components/ui';
import { colors } from '@/theme';

type Props = {
  lessons: NationalLesson[];
  doneIds: Set<string>;
  expected: number;
  level: string;
  onToggle: (lessonId: string, done: boolean) => void;
  busy?: boolean;
};
type State = PressableStateCallbackType & { hovered?: boolean };

export function LessonList({ lessons, doneIds, expected, level, onToggle, busy }: Props) {
  const next = lessons.find((l) => !doneIds.has(l.id));
  return (
    <Card i={5} pad={0}>
      <View
        style={{
          padding: 16,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <AppText variant="small">
          Cochez une leçon après l’avoir faite. Le statut se met à jour aussitôt.
        </AppText>
        {next ? (
          <Badge label={`Prochaine : leçon ${next.order}`} />
        ) : (
          <Badge label="Fiche terminée" tone="green" />
        )}
      </View>
      {([1, 2, 3] as const).map((term) => {
        const list = lessons.filter((l) => l.term === term);
        if (!list.length) return null;
        const done = list.filter((l) => doneIds.has(l.id)).length;
        return (
          <View key={term}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 8,
                backgroundColor: colors.tableHead,
                borderTopWidth: 1,
                borderColor: '#EEF2F7',
              }}
            >
              <AppText
                variant="label"
                style={{ flex: 1 }}
                accessibilityRole="header"
              >{`Trimestre ${term}`}</AppText>
              <AppText mono variant="small">{`${done} / ${list.length}`}</AppText>
            </View>
            {list.map((l) => {
              const isDone = doneIds.has(l.id);
              const due = !isDone && l.order <= expected;
              const integ = /intégration/i.test(l.title);
              return (
                <Pressable
                  key={l.id}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isDone, disabled: busy }}
                  accessibilityLabel={l.title}
                  disabled={busy}
                  onPress={() => onToggle(l.id, !isDone)}
                  style={({ hovered }: State) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    minHeight: 52,
                    borderTopWidth: 1,
                    borderColor: '#EEF2F7',
                    backgroundColor: hovered ? '#F8FAFD' : 'transparent',
                  })}
                >
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 7,
                      borderWidth: 2,
                      borderColor: isDone ? colors.navy : due ? colors.red : colors.border,
                      backgroundColor: isDone ? colors.navy : colors.white,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isDone ? <Icon name="check" size={15} color={colors.white} /> : null}
                  </View>
                  <AppText mono weight="bold" color={colors.muted} style={{ width: 24, fontSize: 13 }}>
                    {l.order}
                  </AppText>
                  <AppText
                    weight={integ ? 'bold' : 'medium'}
                    color={isDone ? colors.muted : colors.text}
                    style={{ flex: 1, fontSize: 14, lineHeight: 19 }}
                    numberOfLines={3}
                  >
                    {l.title}
                  </AppText>
                  {due ? <Badge label="En retard" tone="red" /> : null}
                </Pressable>
              );
            })}
          </View>
        );
      })}
      <View style={{ padding: 14, borderTopWidth: 1, borderColor: '#EEF2F7' }}>
        <AppText
          variant="small"
          align="center"
        >{`Fiche de progression harmonisée nationale · ${level} · ${lessons.length} leçons`}</AppText>
      </View>
    </Card>
  );
}
