// "Analyse" view of Résultats: rates per class, class averages, and the Conseil d'Enseignement table.
import { HBars } from '@/components/charts';
import { AppText, Badge, Card, Col, Row, SectionTitle, Table } from '@/components/ui';
import { rateTone } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { rateOf } from '../../teacher/components/format';
import { RatesChart } from '../../teacher/components/RatesChart';

type Props = { classes: ClassOverview[]; sequence: number };

export function ResultsAnalysis({ classes, sequence: s }: Props) {
  return (
    <>
      <Row>
        <Col grow={2} min={420}>
          <RatesChart
            classes={classes}
            sequence={s}
            title={`Taux de réussite · Séquence ${s}`}
            sub="Garçons, filles et total par classe"
          />
        </Col>
        <Col min={300}>
          <Card i={6} style={{ flex: 1 }}>
            <SectionTitle title="Moyenne de classe" sub={`Séquence ${s}, sur 20`} />
            <HBars
              max={20}
              unit=""
              items={classes.map((c) => {
                const m = c.results[s]?.average ?? null;
                return {
                  label: c.cls.name,
                  value: m ?? 0,
                  sub: c.results[s] ? (m === null ? 'pas de moyenne' : '') : 'non saisi',
                  color: (m ?? 0) >= 10 ? colors.navy : (m ?? 0) >= 8 ? colors.amberSolid : colors.red,
                };
              })}
            />
          </Card>
        </Col>
      </Row>
      <Card i={7}>
        <SectionTitle title="Tableau statistique" sub={`Séquence ${s} · format du Conseil d’Enseignement`} />
        <Table
          head={[
            'Classe',
            'Évalués G',
            'Évalués F',
            'Total',
            '≥10 G',
            '≥10 F',
            '≥10 T',
            'Taux G',
            'Taux F',
            'Taux T',
          ]}
          flex={[1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1]}
          rows={classes.map((c) => {
            const r = rateOf(c.results[s]);
            if (!r)
              return [
                c.cls.name,
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                '—',
                <Badge key="b" label="À saisir" tone="grey" />,
              ];
            return [
              c.cls.name,
              r.evaluatedBoys,
              r.evaluatedGirls,
              r.evaluated,
              r.passedBoys,
              r.passedGirls,
              r.passed,
              `${r.rateBoys}%`,
              `${r.rateGirls}%`,
              <Badge key="b" label={`${r.rate}%`} tone={rateTone(r.rate)} />,
            ];
          })}
        />
        <AppText variant="small" style={{ marginTop: 12 }}>
          Taux = élèves ayant 10/20 ou plus ÷ élèves évalués. Les totaux sont calculés par Penka.
        </AppText>
      </Card>
    </>
  );
}
