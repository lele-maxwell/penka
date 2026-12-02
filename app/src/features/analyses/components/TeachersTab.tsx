// Analyses › Enseignants: one line per teacher, then the classes and summary of the one picked.
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { Member } from '@/api';
import { Donut, rateColor, rateText } from '@/components/charts';
import { AppText, Badge, Card, Col, ProgressBar, Row, SectionTitle, Table } from '@/components/ui';
import { rateTone } from '@/domain/rates';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { coverageOf, sumOf } from '../../hod/components/stats';
import { signed } from '../../teacher/components/format';

type Props = { classes: ClassOverview[]; members: Member[]; sequence: number };

const initials = (n: string) => {
  const p = n.trim().split(/\s+/);
  return ((p[1]?.[0] ?? '') + (p[0]?.[0] ?? '')).toUpperCase();
};

export function TeachersTab({ classes, members, sequence: s }: Props) {
  const { isPhone: narrow } = useBreakpoint();
  const list = members.filter((m) => classes.some((c) => c.cls.teacherId === m.id));
  const [sel, setSel] = useState(list[0]?.id ?? '');
  const t = list.find((m) => m.id === sel) ?? list[0];
  if (!t) return <AppText>Aucun enseignant n’a encore de classe.</AppText>;
  const info = (m: Member) => {
    const own = classes.filter((c) => c.cls.teacherId === m.id);
    return {
      own,
      a: sumOf(own, s),
      cov: coverageOf(own),
      late: own.filter((c) => c.progress.status.key !== 'onTrack' && c.progress.status.key !== 'ahead')
        .length,
    };
  };
  const bubble = (m: Member, size: number) => (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: sel === m.id ? colors.navy : colors.light2,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AppText
        weight="extrabold"
        color={sel === m.id ? colors.white : colors.navy}
        style={{ fontSize: size > 34 ? 13 : 12 }}
      >
        {initials(m.fullName)}
      </AppText>
    </View>
  );
  const status = (late: number) =>
    late ? <Badge label={`${late} en retard`} tone="amber" /> : <Badge label="À jour" tone="green" />;
  const cur = info(t);

  return (
    <>
      {narrow ? (
        <View style={{ gap: 10 }}>
          {list.map((m, k) => {
            const x = info(m);
            const on = sel === m.id;
            return (
              <Pressable
                key={m.id}
                {...ds({ press: '1', a: 'up', d: String(k + 1) })}
                onPress={() => setSel(m.id)}
                style={{
                  backgroundColor: colors.white,
                  borderRadius: 16,
                  borderWidth: on ? 2 : 1,
                  borderColor: on ? colors.navy : colors.border,
                  padding: on ? 13 : 14,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  {bubble(m, 40)}
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <AppText
                      weight="extrabold"
                      color={colors.text}
                      style={{ fontSize: 15 }}
                      numberOfLines={1}
                    >
                      {m.fullName}
                    </AppText>
                    <AppText
                      variant="small"
                      numberOfLines={1}
                    >{`${x.own.length} classes · ${m.grade}${m.role === 'hod' ? ' · Chef de dépt.' : ''}`}</AppText>
                  </View>
                  {status(x.late)}
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 12,
                    backgroundColor: '#F6F7FA',
                    borderRadius: 12,
                    paddingVertical: 10,
                  }}
                >
                  {[
                    [
                      'Réussite',
                      x.a.classes ? `${x.a.rate}%` : '—',
                      x.a.classes ? rateText(x.a.rate) : colors.muted,
                    ],
                    ['Couverture', `${x.cov.rate}%`, colors.text],
                    ['Classes', `${x.own.length}`, colors.text],
                  ].map(([l, v, col], j) => (
                    <View
                      key={l}
                      style={{
                        flex: 1,
                        alignItems: 'center',
                        borderLeftWidth: j ? 1 : 0,
                        borderColor: colors.border,
                      }}
                    >
                      <AppText mono weight="extrabold" color={col} style={{ fontSize: 16 }}>
                        {v}
                      </AppText>
                      <AppText color={colors.muted} style={{ fontSize: 11, marginTop: 1 }}>
                        {l}
                      </AppText>
                    </View>
                  ))}
                </View>
              </Pressable>
            );
          })}
        </View>
      ) : (
        <Card i={3} pad={8}>
          <Table
            head={['Enseignant', 'Classes', 'Couverture', 'Fiches', `Réussite S${s}`, 'Statut']}
            flex={[2, 1, 1, 1, 1, 1.3]}
            rows={list.map((m) => {
              const x = info(m);
              return [
                <Pressable
                  key="n"
                  accessibilityRole="button"
                  onPress={() => setSel(m.id)}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
                >
                  {bubble(m, 32)}
                  <View>
                    <AppText
                      weight="bold"
                      color={sel === m.id ? colors.navy : colors.text}
                      style={{ fontSize: 13 }}
                    >
                      {m.fullName}
                    </AppText>
                    <AppText
                      variant="small"
                      style={{ fontSize: 11 }}
                    >{`${m.grade}${m.role === 'hod' ? ' · Chef de dépt.' : ''}`}</AppText>
                  </View>
                </Pressable>,
                x.own.length,
                `${x.cov.rate}%`,
                `${x.cov.ofFiche}%`,
                x.a.classes ? (
                  <Badge key="r" label={`${x.a.rate}%`} tone={rateTone(x.a.rate)} />
                ) : (
                  <Badge key="r" label="—" tone="grey" />
                ),
                <View key="s">{status(x.late)}</View>,
              ];
            })}
          />
        </Card>
      )}
      <Row>
        <Col grow={2} min={420}>
          <Card i={4}>
            <SectionTitle
              title={`Classes de ${t.fullName}`}
              sub="Progression par rapport à l’attendu (trait foncé = attendu aujourd’hui)"
            />
            {cur.own.map((c) => {
              const p = c.progress;
              return (
                <View
                  key={c.cls.id}
                  style={{ paddingVertical: 10, borderTopWidth: 1, borderColor: '#EEF2F7' }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 8,
                      gap: 8,
                    }}
                  >
                    <AppText weight="bold" color={colors.text}>
                      {c.cls.name}
                      <AppText variant="small">{`  ${p.done}/${p.total} leçons`}</AppText>
                    </AppText>
                    <Badge
                      label={
                        p.status.key === 'onTrack'
                          ? p.status.label
                          : `${p.status.label} · ${signed(p.status.gap)}`
                      }
                      tone={p.status.tone}
                      dot
                    />
                  </View>
                  <ProgressBar
                    value={p.donePct}
                    marker={p.expectedPct}
                    color={
                      p.status.key === 'late'
                        ? colors.red
                        : p.status.key === 'slightlyLate'
                          ? '#F59E0B'
                          : colors.navy
                    }
                  />
                </View>
              );
            })}
          </Card>
        </Col>
        <Col min={300}>
          <Card i={5} style={{ flex: 1 }}>
            <SectionTitle
              title="Synthèse"
              sub={`${t.grade} · ${cur.own.length} classe${cur.own.length > 1 ? 's' : ''}`}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                flexWrap: narrow ? 'nowrap' : 'wrap',
                gap: narrow ? 4 : 12,
              }}
            >
              <Donut
                value={cur.a.rate}
                size={narrow ? 88 : 100}
                color={rateColor(cur.a.rate)}
                label={`Réussite S${s}`}
              />
              <Donut value={cur.cov.rate} size={narrow ? 88 : 100} label="Couverture" />
              <Donut value={cur.cov.ofFiche} size={narrow ? 88 : 100} color={colors.sky} label="Fiches" />
            </View>
          </Card>
        </Col>
      </Row>
    </>
  );
}
