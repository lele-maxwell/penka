// "Alertes": built from the teacher's own data (results to enter, low rate, behind the fiche, gap girls/boys).
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText, Badge, Card, SectionTitle } from '@/components/ui';
import { colors, ds } from '@/theme';

import type { Overview } from '../../classes/hooks/useClassOverview';

import { rateOf } from './format';

type Tone = 'red' | 'amber' | 'blue';
type Alert = { tone: Tone; cls: string; tag: string; text: string; icon: IconName; href: string };

export function buildAlerts(o: Overview, base = '/enseignant'): Alert[] {
  const seq = o.currentSequence;
  const open = !o.closed.has(seq);
  const out: Alert[] = [];
  for (const c of o.classes) {
    const r = rateOf(c.results[seq]);
    const st = c.progress.status;
    const name = c.cls.name;
    if (!r && open)
      out.push({
        tone: 'blue',
        cls: name,
        tag: 'À saisir',
        text: `Résultats de la séquence ${seq} pas encore saisis`,
        icon: 'edit',
        href: `${base}/sequences`,
      });
    if (r && r.rate < 30)
      out.push({
        tone: 'red',
        cls: name,
        tag: `${r.rate} %`,
        text: 'Taux de réussite sous le seuil de 30 %',
        icon: 'chart',
        href: `${base}/statistiques`,
      });
    if (st.key === 'late')
      out.push({
        tone: 'red',
        cls: name,
        tag: `${-st.gap} leçons`,
        text: 'En retard sur la fiche de progression',
        icon: 'route',
        href: `${base}/progression?classe=${c.cls.id}`,
      });
    else if (st.key === 'slightlyLate')
      out.push({
        tone: 'amber',
        cls: name,
        tag: `${-st.gap} leçons`,
        text: 'Léger retard sur la fiche de progression',
        icon: 'clock',
        href: `${base}/progression?classe=${c.cls.id}`,
      });
    if (r && Math.abs(r.rateGirls - r.rateBoys) >= 15)
      out.push({
        tone: 'amber',
        cls: name,
        tag: `${Math.abs(r.rateGirls - r.rateBoys)} pts`,
        text: 'Écart important entre filles et garçons',
        icon: 'users',
        href: `${base}/statistiques`,
      });
  }
  return out;
}

const fg = (t: Tone) => (t === 'red' ? colors.red : t === 'amber' ? colors.amber : colors.accent);
const bg = (t: Tone) => (t === 'red' ? colors.redBg : t === 'amber' ? colors.amberBg : colors.light);

export function Alerts({ overview, i = 6 }: { overview: Overview; i?: number }) {
  const router = useRouter();
  const alerts = buildAlerts(overview);
  return (
    <Card i={i} style={{ flex: 1 }}>
      <SectionTitle
        title="Alertes"
        sub="Générées à partir de vos données"
        right={<Badge label={`${alerts.length}`} tone={alerts.length ? 'red' : 'green'} />}
      />
      {alerts.length === 0 ? <AppText>Aucune alerte. Tout est en ordre.</AppText> : null}
      <View style={{ gap: 10 }}>
        {alerts.slice(0, 6).map((a, k) => (
          <Pressable
            key={k}
            {...ds({ row: '1' })}
            accessibilityRole="link"
            onPress={() => router.push(a.href as never)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              padding: 12,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: '#FAFBFC',
            }}
          >
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: bg(a.tone),
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={a.icon} size={17} color={fg(a.tone)} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText weight="bold" color={colors.text} style={{ fontSize: 14 }}>
                {a.cls}
              </AppText>
              <AppText color={colors.muted} style={{ fontSize: 12.5, lineHeight: 17, marginTop: 1 }}>
                {a.text}
              </AppText>
            </View>
            <View
              style={{
                backgroundColor: bg(a.tone),
                borderRadius: 999,
                paddingHorizontal: 9,
                paddingVertical: 4,
              }}
            >
              <AppText mono weight="bold" color={fg(a.tone)} style={{ fontSize: 12 }}>
                {a.tag}
              </AppText>
            </View>
          </Pressable>
        ))}
      </View>
    </Card>
  );
}
