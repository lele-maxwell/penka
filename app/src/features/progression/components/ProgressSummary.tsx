// Big card at the top of "Ma progression": lessons done, bar with the expected marker, term marks,
// and a sentence saying how far ahead or behind the class is.
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { NationalLesson } from '@/api';
import { AppText, Badge, Card, ProgressBar } from '@/components/ui';
import type { ClassProgress } from '@/domain/progress';
import { termOfWeek, WEEKS_PER_TERM } from '@/domain/school-year';
import { colors } from '@/theme';

import { signed } from '../../teacher/components/format';

type Props = {
  progress: ClassProgress;
  lessons: NationalLesson[];
  doneIds: Set<string>;
  week: number;
};

export function ProgressSummary({ progress: p, lessons, doneIds, week }: Props) {
  const [more, setMore] = useState(false);
  const st = p.status;
  const term = termOfWeek(week);
  const upTo = (t: number) => lessons.filter((l) => l.term <= t).length;
  const termGoal = upTo(term);
  const left = Math.max(0, termGoal - p.done);
  const weeksLeft = Math.max(1, term * WEEKS_PER_TERM - week + 1);
  const box = colors.background;
  const ink = st.key === 'late' ? colors.alert : colors.navy;
  const termDone = lessons.filter((l) => l.term <= term && doneIds.has(l.id)).length;
  return (
    <Card i={3} style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
        <View>
          <AppText
            weight="extrabold"
            color={colors.text}
            style={{ fontSize: 22, lineHeight: 28, letterSpacing: -0.5, marginTop: 4 }}
          >
            {`${p.done} leçons faites sur ${p.total}`}
          </AppText>
        </View>
        <Badge
          label={st.key === 'onTrack' ? st.label : `${st.label} · ${signed(st.gap)}`}
          tone={st.tone}
          dot
        />
      </View>
      <View style={{ marginTop: 20 }}>
        <ProgressBar value={p.donePct} marker={p.expectedPct} height={14} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
          {[1, 2, 3].map((t) => (
            <View key={t}>
              <AppText variant="small" weight="bold" color={colors.textSoft}>{`Trim. ${t}`}</AppText>
              <AppText variant="small">{`${upTo(t)} leçons`}</AppText>
            </View>
          ))}
        </View>
      </View>
      <View style={{ marginTop: 18, backgroundColor: box, borderRadius: 12, padding: 14 }}>
        <AppText weight="bold" color={ink}>
          {st.gap < -1
            ? `Vous avez ${-st.gap} leçons de retard.`
            : st.gap > 0
              ? `Vous avez ${st.gap} leçon${st.gap > 1 ? 's' : ''} d’avance.`
              : 'Vous êtes dans les temps.'}
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: more }}
          onPress={() => setMore(!more)}
          style={{ marginTop: 4, minHeight: 28, justifyContent: 'center' }}
        >
          <AppText weight="semibold" color={colors.muted} style={{ fontSize: 12.5 }}>
            {more ? 'Masquer' : 'Voir le détail'}
          </AppText>
        </Pressable>
        {more ? (
          <AppText style={{ marginTop: 2 }}>
            {left > 0
              ? `Il reste ${left} leçon${left > 1 ? 's' : ''} pour atteindre l’objectif du trimestre ${term} (${termGoal}) en ${weeksLeft} semaine${weeksLeft > 1 ? 's' : ''}. ${termDone < termGoal - weeksLeft * 2 ? 'Prévoyez des séances de rattrapage.' : 'Le rythme actuel suffit.'}`
              : `Objectif du trimestre ${term} atteint (${termGoal} leçons).`}
          </AppText>
        ) : null}
      </View>
    </Card>
  );
}
