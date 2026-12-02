// Four key numbers of the department (dashboard and analyses).
import { Row, StatCard } from '@/components/ui';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { rateOf, signed } from '../../teacher/components/format';

import { coverageOf, enteredIn, sumOf } from './stats';

export function HodKpis({ classes, sequence: s }: { classes: ClassOverview[]; sequence: number }) {
  const a = sumOf(classes, s);
  const b = sumOf(classes, s - 1);
  const cov = coverageOf(classes);
  const weak = classes
    .map((c) => ({ c, r: rateOf(c.results[s]) }))
    .filter((x) => x.r && x.r.rate < 30)
    .sort((x, y) => x.r!.rate - y.r!.rate);
  const entered = enteredIn(classes, s);
  const missing = classes.length - entered;
  return (
    <Row>
      <StatCard
        i={1}
        icon="target"
        label={`Taux de réussite (Séq. ${s})`}
        value={a.classes ? a.rate : '—'}
        unit={a.classes ? '%' : undefined}
        hint={
          !a.classes
            ? 'Aucun résultat saisi'
            : !b.classes
              ? 'Première séquence'
              : `${signed(a.rate - b.rate)} pts vs Séq. ${s - 1} (${b.rate} %)`
        }
        tone={!a.classes ? 'grey' : !b.classes || a.rate >= b.rate ? 'green' : 'red'}
      />
      <StatCard
        i={2}
        icon="route"
        label="Couverture des programmes"
        value={cov.rate}
        unit="%"
        hint={`${cov.done} / ${cov.expected} leçons prévues à ce jour`}
        tone={cov.rate >= 90 ? 'green' : 'amber'}
      />
      <StatCard
        i={3}
        icon="alert"
        label="Classes sous 30 %"
        value={weak.length}
        unit={`/ ${classes.length}`}
        hint={
          weak.length
            ? weak
                .slice(0, 3)
                .map((x) => x.c.cls.name)
                .join(', ')
            : 'Aucune'
        }
        tone={weak.length ? 'red' : 'green'}
      />
      <StatCard
        i={4}
        icon="edit"
        label={`Saisies séquence ${s}`}
        value={entered}
        unit={`/ ${classes.length}`}
        hint={missing ? `${missing} en attente` : 'Complet'}
        tone={missing ? 'amber' : 'green'}
      />
    </Row>
  );
}
