// "/enseignant/progression" (Ma progression): tick the lessons taught, against the national fiche.
import { useLocalSearchParams, useRouter } from 'expo-router';

import { QueryGate } from '@/components/feedback/QueryGate';
import { useToast } from '@/components/feedback/Toast';
import { Screen } from '@/components/layout';
import { Card, Chips, Col, EmptyState, Notice, Row } from '@/components/ui';

import { useClassOverview } from '../classes/hooks/useClassOverview';

import { CoverageCard } from './components/CoverageCard';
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
    <Screen title="Ma progression" sub="Comparée à la fiche de progression harmonisée nationale">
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
          const c = o.classes.find((x) => x.cls.id === classe) ?? o.classes[0];
          return (
            <>
              <Chips
                items={o.classes.map((x) => ({ key: x.cls.id, label: x.cls.name }))}
                value={c.cls.id}
                onChange={(id) => router.setParams({ classe: id })}
              />
              <Row>
                <Col grow={2} min={420}>
                  <ProgressSummary
                    title={`${c.cls.name} · ${o.department.subjectName} · ${c.cls.hoursPerWeek} h/semaine`}
                    progress={c.progress}
                    lessons={c.lessons}
                    doneIds={c.doneIds}
                    week={o.week}
                  />
                </Col>
                <Col min={280}>
                  <CoverageCard progress={c.progress} lessons={c.lessons} doneIds={c.doneIds} week={o.week} />
                </Col>
              </Row>
              {toggle.error ? <Notice tone="error">{toggle.error}</Notice> : null}
              {c.lessons.length ? (
                <LessonList
                  lessons={c.lessons}
                  doneIds={c.doneIds}
                  expected={c.progress.expected}
                  level={c.cls.level}
                  busy={toggle.saving}
                  onToggle={async (lessonId, done) => {
                    const ok = await toggle.run(c.cls.id, lessonId, done);
                    const order = c.lessons.find((l) => l.id === lessonId)?.order;
                    if (ok !== undefined)
                      toast.show(done ? `Leçon ${order} marquée comme faite` : `Leçon ${order} décochée`);
                  }}
                />
              ) : (
                <Notice tone="warning">
                  La fiche nationale de ce niveau n’est pas encore chargée dans Penka.
                </Notice>
              )}
            </>
          );
        }}
      </QueryGate>
    </Screen>
  );
}
