// "Données pédagogiques": the CE table. One line per class, a synthesis per level, then the total.
// Rates come from the sums, never from averages of rates.
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { AppText, Table, Tabs } from '@/components/ui';
import { pct, summarize } from '@/domain/rates';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { inCycle, levelsIn } from '../../hod/components/stats';

const LINE = '#DCE4F0';
const HEAD = '#C7D5EA';

function Cell({
  v,
  w = 44,
  bold,
  bg,
  alert,
}: {
  v: string | number;
  w?: number;
  bold?: boolean;
  bg?: string;
  alert?: boolean;
}) {
  return (
    <View
      style={{
        width: w,
        paddingVertical: 6,
        borderRightWidth: 1,
        borderColor: LINE,
        alignItems: 'center',
        backgroundColor: bg,
      }}
    >
      <AppText
        mono
        weight={bold ? 'extrabold' : 'medium'}
        color={alert ? colors.alert : colors.text}
        style={{ fontSize: 11.5 }}
      >
        {v}
      </AppText>
    </View>
  );
}

function Head({ v, w = 44 }: { v: string; w?: number }) {
  return (
    <View
      style={{
        width: w,
        paddingVertical: 6,
        borderRightWidth: 1,
        borderColor: HEAD,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.light,
      }}
    >
      <AppText weight="extrabold" color={colors.navyDark} style={{ fontSize: 10.5 }}>
        {v}
      </AppText>
    </View>
  );
}

function Line({ label, list, s, bold }: { label: string; list: ClassOverview[]; s: number; bold?: boolean }) {
  const r = summarize(list.map((c) => c.results[s]).filter((x) => x !== undefined));
  const lp = list.reduce((a, c) => a + c.progress.expected, 0);
  const lf = list.reduce((a, c) => a + c.progress.done, 0);
  const bg = bold ? '#F1F6FE' : undefined;
  const n = r.classes > 0;
  const v = (x: number) => (n ? x : '—');
  return (
    <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderColor: LINE }}>
      <Cell v={label} w={110} bold bg={bg} />
      <Cell v={lp} bold={bold} bg={bg} />
      <Cell v={lf} bold={bold} bg={bg} />
      <Cell v={pct(lf, lp || 1)} bold bg={bg} />
      <Cell v={v(r.evaluatedBoys)} w={40} bold={bold} bg={bg} />
      <Cell v={v(r.evaluatedGirls)} w={40} bold={bold} bg={bg} />
      <Cell v={v(r.evaluated)} bold={bold} bg={bg} />
      <Cell v={v(r.passedBoys)} w={40} bold={bold} bg={bg} />
      <Cell v={v(r.passedGirls)} w={40} bold={bold} bg={bg} />
      <Cell v={v(r.passed)} bold={bold} bg={bg} />
      <Cell v={v(r.rateBoys)} w={40} bold bg={bg} />
      <Cell v={v(r.rateGirls)} w={40} bold bg={bg} />
      <Cell v={v(r.rate)} bold bg={bg} alert={n && r.rate < 30} />
    </View>
  );
}

export function DataTable({ classes, sequence: s }: { classes: ClassOverview[]; sequence: number }) {
  const { isPhone } = useBreakpoint();
  const [group, setGroup] = useState<'inter' | 'exam'>('inter');
  const list = classes.filter((c) => inCycle(c, group));
  return (
    <View>
      <View style={{ marginBottom: 10 }}>
        <Tabs
          tabs={[
            { key: 'inter', label: 'Classes intermédiaires' },
            { key: 'exam', label: 'Classes d’examen' },
          ]}
          value={group}
          onChange={setGroup}
        />
      </View>
      {list.length === 0 ? (
        <AppText variant="small">Aucune classe dans ce groupe.</AppText>
      ) : isPhone ? (
        <PhoneTable list={list} s={s} />
      ) : (
        <ScrollView horizontal>
          <View style={{ borderWidth: 1, borderColor: HEAD }}>
            <View style={{ flexDirection: 'row' }}>
              <Head v="" w={110} />
              <Head v="Leçons" w={132} />
              <Head v="Élèves évalués" w={124} />
              <Head v="Notes ≥ 10" w={124} />
              <Head v="Taux (%)" w={124} />
            </View>
            <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderColor: HEAD }}>
              <Head v="Classe" w={110} />
              <Head v="LP" />
              <Head v="LF" />
              <Head v="T" />
              {['G', 'F', 'T', 'G', 'F', 'T', 'G', 'F', 'T'].map((h, i) => (
                <Head key={i} v={h} w={h === 'T' ? 44 : 40} />
              ))}
            </View>
            {levelsIn(list).map((l) => {
              const lv = list.filter((c) => c.cls.level === l);
              return (
                <View key={l}>
                  {lv.map((c) => (
                    <Line key={c.cls.id} label={c.cls.name} list={[c]} s={s} />
                  ))}
                  <Line label={`Synthèse ${l}`} list={lv} s={s} bold />
                </View>
              );
            })}
            <Line label={group === 'inter' ? 'Total inter.' : 'Total examens'} list={list} s={s} bold />
          </View>
        </ScrollView>
      )}
      <AppText variant="small" style={{ marginTop: 8 }}>
        LP/LF : leçons prévues à ce jour / faites · T : taux · G/F : garçons/filles
      </AppText>
    </View>
  );
}

// Phones: one line per class and per level synthesis (name and rate); tap a line for the other numbers.
function PhoneTable({ list, s }: { list: ClassOverview[]; s: number }) {
  const line = (label: string, cls: ClassOverview[]) => {
    const r = summarize(cls.map((c) => c.results[s]).filter((x) => x !== undefined));
    const lp = cls.reduce((a, c) => a + c.progress.expected, 0);
    const lf = cls.reduce((a, c) => a + c.progress.done, 0);
    const n = r.classes > 0;
    return [
      label,
      `${lf}/${lp}`,
      n ? r.evaluated : '—',
      n ? r.passed : '—',
      n ? `${r.rateBoys}%` : '—',
      n ? `${r.rateGirls}%` : '—',
      n ? (
        <AppText
          key="t"
          mono
          weight="bold"
          color={r.rate < 30 ? colors.alert : colors.text}
          style={{ fontSize: 13 }}
        >
          {`${r.rate}%`}
        </AppText>
      ) : (
        '—'
      ),
    ];
  };
  const rows = levelsIn(list).flatMap((l) => {
    const lv = list.filter((c) => c.cls.level === l);
    return [...lv.map((c) => line(c.cls.name, [c])), line(`Synthèse ${l}`, lv)];
  });
  return (
    <Table
      head={['Classe', 'Leçons', 'Évalués', '≥ 10', 'Taux G', 'Taux F', 'Taux']}
      rows={[...rows, line('Total', list)]}
    />
  );
}
