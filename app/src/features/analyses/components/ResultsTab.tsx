// Analyses › Résultats: map (classes × séquences), ranking, girls/boys, and the CE table.
import { useState } from 'react';
import { View } from 'react-native';

import { GroupedBars, Heatmap, HBars, Legend } from '@/components/charts';
import { AppText, Badge, Card, Chips, Col, Row, SectionTitle, Table, Tabs } from '@/components/ui';
import { rateTone } from '@/domain/rates';
import { SEQUENCES } from '@/domain/school-year';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { inCycle, levelsIn, sumOf, type Cycle } from '../../hod/components/stats';
import { rateOf, signed } from '../../teacher/components/format';

type View_ = 'carte' | 'classement' | 'genre' | 'tableau';

export function ResultsTab({ classes, sequence: s }: { classes: ClassOverview[]; sequence: number }) {
  const [view, setView] = useState<View_>('carte');
  const [cyc, setCyc] = useState<Cycle>('all');
  const list = classes.filter((c) => inCycle(c, cyc));
  return (
    <>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
        <Chips<Cycle>
          items={[
            { key: 'all', label: 'Toutes les classes' },
            { key: 'inter', label: 'Classes intermédiaires' },
            { key: 'exam', label: 'Classes d’examen' },
          ]}
          value={cyc}
          onChange={setCyc}
        />
        <Tabs<View_>
          tabs={[
            { key: 'carte', label: 'Carte' },
            { key: 'classement', label: 'Classement' },
            { key: 'genre', label: 'Filles / Garçons' },
            { key: 'tableau', label: 'Tableau CE' },
          ]}
          value={view}
          onChange={setView}
        />
      </View>
      {view === 'carte' ? (
        <Card i={3}>
          <SectionTitle
            title="Carte des résultats"
            sub="Taux de réussite par classe et par séquence. Une baisse ou une remontée se voit d’un coup d’œil."
          />
          <Heatmap
            rows={list.map((c) => ({ key: c.cls.id, label: c.cls.name, sub: c.teacher?.fullName }))}
            cols={SEQUENCES.map((n) => `Séq. ${n}`)}
            get={(id, ci) => rateOf(list.find((x) => x.cls.id === id)?.results[ci + 1])?.rate ?? null}
          />
        </Card>
      ) : null}
      {view === 'classement' ? (
        <Card i={3}>
          <SectionTitle title={`Classement des classes · Séquence ${s}`} sub="Du plus faible au plus élevé" />
          <HBars
            items={[...list]
              .sort((a, b) => (rateOf(a.results[s])?.rate ?? -1) - (rateOf(b.results[s])?.rate ?? -1))
              .map((c) => ({
                label: c.cls.name,
                sub: c.teacher?.fullName,
                value: rateOf(c.results[s])?.rate ?? 0,
              }))}
          />
        </Card>
      ) : null}
      {view === 'genre' ? <GenderView list={list} s={s} /> : null}
      {view === 'tableau' ? <CeTable list={list} s={s} /> : null}
    </>
  );
}

function GenderView({ list, s }: { list: ClassOverview[]; s: number }) {
  const levels = levelsIn(list);
  const per = levels.map((l) =>
    sumOf(
      list.filter((c) => c.cls.level === l),
      s,
    ),
  );
  const gaps = list
    .map((c) => ({ c, r: rateOf(c.results[s]) }))
    .filter((x) => x.r)
    .sort((a, b) => Math.abs(b.r!.rateGirls - b.r!.rateBoys) - Math.abs(a.r!.rateGirls - a.r!.rateBoys))
    .slice(0, 7);
  return (
    <Row>
      <Col grow={2} min={440}>
        <Card i={3}>
          <SectionTitle
            title="Taux de réussite filles et garçons par niveau"
            sub={`Séquence ${s}`}
            right={
              <Legend
                items={[
                  { color: colors.boys, label: 'Garçons' },
                  { color: colors.girls, label: 'Filles' },
                ]}
              />
            }
          />
          <GroupedBars
            label="Taux de réussite filles et garçons par niveau"
            categories={levels}
            series={[
              {
                label: 'Garçons',
                color: colors.boys,
                values: per.map((p) => (p.classes ? p.rateBoys : null)),
              },
              {
                label: 'Filles',
                color: colors.girls,
                values: per.map((p) => (p.classes ? p.rateGirls : null)),
              },
            ]}
          />
        </Card>
      </Col>
      <Col min={300}>
        <Card i={4} style={{ flex: 1 }}>
          <SectionTitle title="Plus grands écarts" sub="Différence filles − garçons, en points" />
          {gaps.map(({ c, r }) => {
            const d = r!.rateGirls - r!.rateBoys;
            return (
              <View
                key={c.cls.id}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingVertical: 9,
                  borderTopWidth: 1,
                  borderColor: '#EEF2F7',
                  gap: 8,
                }}
              >
                <AppText weight="semibold" color={colors.text}>
                  {c.cls.name}
                </AppText>
                <AppText variant="small">{`G ${r!.rateBoys}% · F ${r!.rateGirls}%`}</AppText>
                <Badge label={signed(d)} tone={Math.abs(d) >= 15 ? 'amber' : 'grey'} />
              </View>
            );
          })}
        </Card>
      </Col>
    </Row>
  );
}

function CeTable({ list, s }: { list: ClassOverview[]; s: number }) {
  const a = sumOf(list, s);
  return (
    <Card i={3} pad={8}>
      <Table
        head={['Classe', 'Év. G', 'Év. F', 'Év. T', '≥10 G', '≥10 F', '≥10 T', 'Taux G', 'Taux F', 'Taux T']}
        flex={[1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1.1]}
        rows={[
          ...list.map((c) => {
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
                <Badge key="b" label="En attente" tone="grey" />,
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
          }),
          [
            <AppText key="s" weight="extrabold" color={colors.navy} style={{ fontSize: 13 }}>
              Synthèse
            </AppText>,
            a.evaluatedBoys,
            a.evaluatedGirls,
            a.evaluated,
            a.passedBoys,
            a.passedGirls,
            a.passed,
            `${a.rateBoys}%`,
            `${a.rateGirls}%`,
            <Badge key="b" label={`${a.rate}%`} tone="blue" />,
          ],
        ]}
      />
      <AppText variant="small" style={{ padding: 12 }}>
        Les synthèses sont des sommes ; les taux sont recalculés à partir des sommes, jamais moyennés.
      </AppText>
    </Card>
  );
}
