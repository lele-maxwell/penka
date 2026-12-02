// "/enseignant/progression": tick the lessons taught, against the national fiche of each class.
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';

import { QueryGate } from '@/components/feedback/QueryGate';
import { useToast } from '@/components/feedback/Toast';
import { Screen } from '@/components/layout';
import { Card, Chips, EmptyState, Notice } from '@/components/ui';

import { useClassOverview } from '../classes/hooks/useClassOverview';

import { LessonList } from './components/LessonList';
import { ProgressSummary } from './components/ProgressSummary';
import { useToggleLesson } from './hooks/useToggleLesson';

export function ProgressionScreen() {
  const router = useRouter();
  const toast = useToast();
  const { classe } = useLocalSearchParams<{ classe?: string }>();
  const query = useClassOverview({ mine: true });
  const toggle = useToggleLesson();

  return (
    <Screen
      title="Progression"
      sub="Cochez les leçons faites. La fiche de progression nationale de chaque classe est déjà chargée."
    >
      <QueryGate query={query}>
        {(o) => {
          if (!o.classes.length) {
            return (
              <Card>
                <EmptyState
                  icon="route"
                  title="Aucune classe pour l’instant"
                  text="Votre chef de département vous affectera vos classes."
                />
              </Card>
            );
          }
          const current = o.classes.find((c) => c.cls.id === classe) ?? o.classes[0];
          return (
            <View style={{ gap: 16 }}>
              <Chips
                items={o.classes.map((c) => ({ key: c.cls.id, label: c.cls.name }))}
                value={current.cls.id}
                onChange={(id) => router.setParams({ classe: id })}
              />
              <ProgressSummary name={current.cls.name} progress={current.progress} week={o.week} />
              {toggle.error ? <Notice tone="error">{toggle.error}</Notice> : null}
              {current.lessons.length ? (
                <LessonList
                  lessons={current.lessons}
                  doneIds={current.doneIds}
                  expected={current.progress.expected}
                  busy={toggle.saving}
                  onToggle={async (lessonId, done) => {
                    const ok = await toggle.run(current.cls.id, lessonId, done);
                    if (ok !== undefined) toast.show(done ? 'Leçon cochée.' : 'Leçon décochée.');
                  }}
                />
              ) : (
                <Notice tone="warning">
                  La fiche nationale de ce niveau n’est pas encore chargée dans Penka.
                </Notice>
              )}
            </View>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
