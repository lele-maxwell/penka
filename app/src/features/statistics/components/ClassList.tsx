// "Mes classes": one row per class (status, fiche bar, success rate). Tap a row to see its details.
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { rateText } from '@/components/charts';
import { Icon } from '@/components/icons/Icon';
import { AppText, Badge, Button, Card, ProgressBar } from '@/components/ui';
import { colors, ds } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';
import { rateOf, signed } from '../../teacher/components/format';

type Props = { classes: ClassOverview[]; sequence: number; progressHref?: string; i?: number };

const barColor = {
  late: colors.red,
  slightlyLate: colors.amberSolid,
  onTrack: colors.navy,
  ahead: colors.navy,
};

export function ClassList({ classes, sequence, progressHref = '/enseignant/progression', i = 5 }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Card i={i} pad={0} style={{ overflow: 'hidden' }}>
      <View style={{ paddingHorizontal: 18, paddingTop: 16, paddingBottom: 10 }}>
        <AppText weight="bold" color={colors.text} style={{ fontSize: 16 }}>
          Mes classes
        </AppText>
        <AppText color={colors.muted} style={{ fontSize: 12.5, marginTop: 2 }}>
          Touchez une classe pour voir le détail
        </AppText>
      </View>
      {classes.map((c) => {
        const p = c.progress;
        const st = p.status;
        const r = rateOf(c.results[sequence]);
        const on = open === c.cls.id;
        const tiles: [string, string, string][] = [
          ['Élèves', `${c.cls.boys + c.cls.girls}`, `${c.cls.boys} G · ${c.cls.girls} F`],
          ['Leçons', `${p.done} / ${p.total}`, `Attendu : ${p.expected}`],
          ['Heures par semaine', `${c.cls.hoursPerWeek} h`, c.cls.level],
          ['Évalués', r ? `${r.evaluated}` : '—', `Séquence ${sequence}`],
          ['Garçons ≥ 10', r ? `${r.rateBoys}%` : '—', `Séquence ${sequence}`],
          ['Filles ≥ 10', r ? `${r.rateGirls}%` : '—', `Séquence ${sequence}`],
        ];
        return (
          <View key={c.cls.id} style={{ borderTopWidth: 1, borderColor: colors.border }}>
            <Pressable
              {...ds({ row: '1' })}
              accessibilityRole="button"
              accessibilityState={{ expanded: on }}
              onPress={() => setOpen(on ? null : c.cls.id)}
              style={{
                paddingHorizontal: 18,
                paddingVertical: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                backgroundColor: on ? '#F7F8FB' : colors.white,
              }}
            >
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <AppText weight="bold" color={colors.text} style={{ fontSize: 15.5 }}>
                    {c.cls.name}
                  </AppText>
                  <Badge
                    label={st.key === 'onTrack' ? st.label : `${st.label} · ${signed(st.gap)}`}
                    tone={st.tone}
                    dot
                  />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 9 }}>
                  <View style={{ flex: 1, maxWidth: 260 }}>
                    <ProgressBar
                      value={p.donePct}
                      marker={p.expectedPct}
                      color={barColor[st.key]}
                      height={6}
                    />
                  </View>
                  <AppText
                    mono
                    color={colors.muted}
                    style={{ fontSize: 12 }}
                  >{`${p.done}/${p.total}`}</AppText>
                </View>
              </View>
              <View style={{ alignItems: 'flex-end', minWidth: 58 }}>
                <AppText
                  mono
                  weight="extrabold"
                  color={r ? rateText(r.rate) : colors.muted}
                  style={{ fontSize: 22, lineHeight: 28 }}
                >
                  {r ? `${r.rate}%` : '—'}
                </AppText>
                <AppText color={colors.muted} style={{ fontSize: 11 }}>
                  réussite
                </AppText>
              </View>
              <View style={{ transform: [{ rotate: on ? '90deg' : '0deg' }] }}>
                <Icon name="arrowRight" size={16} color={colors.muted} />
              </View>
            </Pressable>
            {on ? (
              <View
                {...ds({ a: 'fade' })}
                style={{ paddingHorizontal: 18, paddingBottom: 18, backgroundColor: '#F7F8FB' }}
              >
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                  {tiles.map(([l, v, sub]) => (
                    <View
                      key={l}
                      style={{
                        flexGrow: 1,
                        flexBasis: 140,
                        backgroundColor: colors.white,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: colors.border,
                        padding: 12,
                      }}
                    >
                      <AppText color={colors.muted} style={{ fontSize: 12 }}>
                        {l}
                      </AppText>
                      <AppText
                        mono
                        weight="extrabold"
                        color={colors.text}
                        style={{ fontSize: 18, marginTop: 3 }}
                      >
                        {v}
                      </AppText>
                      <AppText color={colors.muted} style={{ fontSize: 11.5, marginTop: 1 }}>
                        {sub}
                      </AppText>
                    </View>
                  ))}
                </View>
                <Button
                  label="Ouvrir la progression"
                  kind="outline"
                  small
                  icon="route"
                  onPress={() => router.push(`${progressHref}?classe=${c.cls.id}` as never)}
                  style={{ marginTop: 12 }}
                />
              </View>
            ) : null}
          </View>
        );
      })}
    </Card>
  );
}
