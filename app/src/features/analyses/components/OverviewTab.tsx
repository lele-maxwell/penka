// Analyses › Vue d'ensemble: girls and boys, programme coverage, and who has entered their results.
import { View } from 'react-native';

import type { Member } from '@/api';
import { Donut, HBars, SplitBar } from '@/components/charts';
import { AppText, Card, Col, ProgressBar, Row, SectionTitle } from '@/components/ui';
import { pct } from '@/domain/rates';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { coverageOf, pupils, sumOf } from '../../hod/components/stats';
import { Evolution } from '../../statistics/components/Evolution';

type Props = { classes: ClassOverview[]; members: Member[]; sequence: number };

export function OverviewTab({ classes, members, sequence: s }: Props) {
  const a = sumOf(classes, s);
  const p = pupils(classes);
  const cov = coverageOf(classes);
  const late = classes.filter((c) => c.progress.status.key === 'late');
  const exams = classes.filter((c) => ['3e', '1ère', 'Tle'].includes(c.cls.level));
  const examCov = coverageOf(exams);
  return (
    <>
      <Row>
        <Col min={300}>
          <Card i={5} style={{ flex: 1 }}>
            <SectionTitle title="Garçons et filles" sub={`Effectifs et réussite · Séq. ${s}`} />
            <SplitBar boys={p.boys} girls={p.girls} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 18 }}>
              <Donut
                value={a.rateBoys}
                color={colors.boys}
                size={104}
                label="Garçons"
                sub={`${a.passedBoys}/${a.evaluatedBoys}`}
              />
              <Donut
                value={a.rateGirls}
                color={colors.girls}
                size={104}
                label="Filles"
                sub={`${a.passedGirls}/${a.evaluatedGirls}`}
              />
            </View>
          </Card>
        </Col>
        <Col min={300}>
          <Card i={6} style={{ flex: 1 }}>
            <SectionTitle title="Couverture des programmes" sub="Département, à ce jour" />
            <HBars
              items={[
                {
                  label: 'Leçons attendues à ce jour',
                  value: cov.rate,
                  sub: `${cov.done}/${cov.expected}`,
                  color: colors.navy,
                },
                {
                  label: 'Fiches entières',
                  value: cov.ofFiche,
                  sub: `${cov.done}/${cov.total}`,
                  color: colors.accent,
                },
                ...(exams.length
                  ? [
                      {
                        label: 'Classes d’examen',
                        value: examCov.rate,
                        sub: `${examCov.done}/${examCov.expected}`,
                        color: colors.sky,
                      },
                    ]
                  : []),
              ]}
            />
          </Card>
        </Col>
        <Col min={300}>
          <Card i={7} style={{ flex: 1 }}>
            <SectionTitle title="Statut des saisies" sub={`Séquence ${s}`} />
            {members.map((m) => {
              const own = classes.filter((c) => c.cls.teacherId === m.id);
              if (!own.length) return null;
              const done = own.filter((c) => c.results[s]).length;
              const full = done === own.length;
              return (
                <View key={m.id} style={{ paddingVertical: 9, borderTopWidth: 1, borderColor: '#EEF2F7' }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                    <AppText weight="semibold" color={colors.text} style={{ fontSize: 13 }}>
                      {m.fullName}
                    </AppText>
                    <AppText
                      mono
                      variant="small"
                      weight="bold"
                      color={full ? colors.green : colors.amber}
                    >{`${done}/${own.length}`}</AppText>
                  </View>
                  <ProgressBar
                    value={pct(done, own.length)}
                    height={6}
                    color={full ? colors.green : '#F59E0B'}
                  />
                </View>
              );
            })}
            {late.length ? (
              <AppText variant="small" weight="semibold" color={colors.red} style={{ marginTop: 12 }}>
                {`${late.length} classe(s) en retard de progression : ${late.map((c) => c.cls.name).join(', ')}`}
              </AppText>
            ) : null}
          </Card>
        </Col>
      </Row>
      <Evolution
        classes={classes}
        upTo={s}
        title="Évolution du département"
        sub="Par séquence, toutes les classes"
        i={8}
      />
    </>
  );
}
