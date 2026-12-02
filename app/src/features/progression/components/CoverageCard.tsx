// "Couverture": three rings for the class (to date, whole fiche, current term).
import { View } from 'react-native';

import type { NationalLesson } from '@/api';
import { Donut } from '@/components/charts';
import { Card, SectionTitle } from '@/components/ui';
import type { ClassProgress } from '@/domain/progress';
import { pct } from '@/domain/rates';
import { termOfWeek } from '@/domain/school-year';
import { colors } from '@/theme';

type Props = { progress: ClassProgress; lessons: NationalLesson[]; doneIds: Set<string>; week: number };

export function CoverageCard({ progress: p, lessons, doneIds, week }: Props) {
  const term = termOfWeek(week);
  const inTerm = lessons.filter((l) => l.term === term);
  const termDone = inTerm.filter((l) => doneIds.has(l.id)).length;
  const rings: [number, string, string, string][] = [
    [Math.min(100, pct(p.done, p.expected || 1)), 'À ce jour', `${p.done}/${p.expected}`, colors.navy],
    [p.donePct, 'Fiche entière', `${p.done}/${p.total}`, colors.pale],
    [pct(termDone, inTerm.length), `Trimestre ${term}`, `${termDone}/${inTerm.length}`, colors.total],
  ];
  return (
    <Card i={4} style={{ flex: 1 }}>
      <SectionTitle title="Couverture" sub={`Semaine ${week}`} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', flexWrap: 'wrap', rowGap: 16 }}>
        {rings.map(([v, l, s, c]) => (
          <View key={l} style={{ flexBasis: '46%', flexGrow: 1, alignItems: 'center' }}>
            <Donut value={v} size={96} color={c} label={l} sub={s} />
          </View>
        ))}
      </View>
    </Card>
  );
}
