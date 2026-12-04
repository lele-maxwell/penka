// The report as a sheet of paper: school header, title, numbered section headings with their source.
import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { Department } from '@/api';
import { AppText, Badge } from '@/components/ui';
import { termOfSequence } from '@/domain/school-year';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { anim, colors } from '@/theme';

export type Source = 'auto' | 'system' | 'hod';

const SOURCE: Record<Source, [string, 'blue' | 'amber' | 'grey' | 'green']> = {
  auto: ['Calculé automatiquement', 'blue'],
  system: ['Rédigé par le système · à valider', 'amber'],
  hod: ['Saisi par le chef de département', 'grey'],
};

export function Heading({
  n,
  title,
  source,
  edited,
}: {
  n?: string;
  title: string;
  source: Source;
  edited?: boolean;
}) {
  const [label, tone] = edited ? (['Modifié par vous', 'green'] as const) : SOURCE[source];
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        marginTop: 28,
        marginBottom: 12,
        borderBottomWidth: 2,
        borderColor: colors.navy,
        paddingBottom: 6,
      }}
    >
      <AppText weight="extrabold" color={colors.navy} style={{ fontSize: 15, letterSpacing: 0.3 }}>
        {n ? `${n}  ${title}` : title}
      </AppText>
      <Badge label={label} tone={tone} />
    </View>
  );
}

type Props = {
  department: Department;
  sequence: number;
  /** Name under the first signature (head of department, or the teacher). */
  hodName: string;
  title?: string;
  signatures?: string[];
  children: ReactNode;
};

const CE_SIGNATURES = ['LE CHEF DE DÉPARTEMENT', 'LE CENSEUR', 'LE CHEF D’ÉTABLISSEMENT'];

export function Paper({
  department: d,
  sequence,
  hodName,
  title = 'RAPPORT DU CONSEIL D’ENSEIGNEMENT',
  signatures = CE_SIGNATURES,
  children,
}: Props) {
  const { isDesktop: wide } = useBreakpoint();
  return (
    <View
      {...anim('up', 4)}
      style={{
        backgroundColor: colors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#DCE4F0',
        padding: wide ? 44 : 18,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 20,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <View>
          <AppText weight="extrabold" color={colors.text} style={{ fontSize: 12 }}>
            {d.schoolName.toUpperCase()}
          </AppText>
          <AppText color={colors.textSoft} style={{ fontSize: 11 }}>
            {d.town.toUpperCase()}
          </AppText>
        </View>
        <View style={{ alignItems: wide ? 'flex-end' : 'flex-start' }}>
          <AppText weight="bold" color={colors.textSoft} style={{ fontSize: 11 }}>
            SERVICE DE LA PÉDAGOGIE / THE PEDAGOGY SERVICE
          </AppText>
          <AppText
            color={colors.textSoft}
            style={{ fontSize: 11 }}
          >{`ANNÉE SCOLAIRE ${d.schoolYear}`}</AppText>
        </View>
      </View>
      <AppText
        weight="extrabold"
        color={colors.navy}
        align="center"
        style={{ fontSize: wide ? 20 : 17, marginTop: 26 }}
      >
        {title}
      </AppText>
      <AppText weight="bold" color={colors.navy} align="center" style={{ fontSize: 15 }}>
        {`DÉPARTEMENT DE ${d.subjectName.toUpperCase()}`}
      </AppText>
      <AppText color={colors.textSoft} align="center" style={{ fontSize: 12, marginTop: 6 }}>
        {`Séquence ${sequence} / Trimestre ${termOfSequence(sequence)}`}
      </AppText>
      {children}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 40,
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        {signatures.map((s, k) => (
          <View key={s} style={{ alignItems: 'center', minWidth: 160 }}>
            <AppText weight="extrabold" color={colors.textSoft} style={{ fontSize: 11 }}>
              {s}
            </AppText>
            <View style={{ height: 40 }} />
            {k === 0 ? (
              <AppText color={colors.text} style={{ fontSize: 12 }}>
                {hodName}
              </AppText>
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}
