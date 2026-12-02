// Four key numbers of the teacher (dashboard and statistics): success rate, fiche coverage,
// results entered, classes behind.
import { Row, StatCard } from '@/components/ui';
import { pct, summarize } from '@/domain/rates';

import type { Overview } from '../../classes/hooks/useClassOverview';

import { signed } from './format';

export function TeacherKpis({ overview: o, sequence }: { overview: Overview; sequence: number }) {
  const cur = o.classes.map((c) => c.results[sequence]).filter((r) => r !== undefined);
  const prev = o.classes.map((c) => c.results[sequence - 1]).filter((r) => r !== undefined);
  const a = summarize(cur);
  const b = summarize(prev);
  const done = o.classes.reduce((s, c) => s + c.progress.done, 0);
  const expected = o.classes.reduce((s, c) => s + c.progress.expected, 0);
  const cov = pct(done, expected);
  const late = o.classes.filter(
    (c) => c.progress.status.key === 'late' || c.progress.status.key === 'slightlyLate',
  );
  const delta = a.rate - b.rate;
  return (
    <Row>
      <StatCard
        i={1}
        icon="target"
        label={`Taux de réussite (Séq. ${sequence})`}
        value={cur.length ? a.rate : '—'}
        unit={cur.length ? '%' : undefined}
        hint={
          !cur.length
            ? 'Aucun résultat saisi'
            : !prev.length
              ? 'Première séquence'
              : `${signed(delta)} pts vs Séq. ${sequence - 1}`
        }
        tone={!cur.length ? 'grey' : !prev.length || delta >= 0 ? 'green' : 'red'}
      />
      <StatCard
        i={2}
        icon="route"
        label="Couverture du programme"
        value={Math.min(cov, 999)}
        unit="%"
        hint={`${done} / ${expected} leçons prévues à ce jour`}
        tone={cov >= 90 ? 'green' : 'amber'}
      />
      <StatCard
        i={3}
        icon="edit"
        label={`Résultats saisis (Séq. ${sequence})`}
        value={cur.length}
        unit={`/ ${o.classes.length}`}
        hint={
          cur.length === o.classes.length ? 'Toutes les classes' : `${o.classes.length - cur.length} à saisir`
        }
        tone={cur.length === o.classes.length ? 'green' : 'amber'}
      />
      <StatCard
        i={4}
        icon="alert"
        label="Classes en retard"
        value={late.length}
        unit={`/ ${o.classes.length}`}
        hint={late.length ? late.map((c) => c.cls.name).join(', ') : 'Toutes à jour'}
        tone={late.some((c) => c.progress.status.key === 'late') ? 'red' : 'grey'}
      />
    </Row>
  );
}
