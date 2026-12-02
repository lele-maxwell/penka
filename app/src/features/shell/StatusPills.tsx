// Pills on the right of the computer top bar, the sidebar card, and the phone account line:
// the current séquence (or "clôturée") and the connection state.
import { View } from 'react-native';

import type { Department } from '@/api';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { schoolWeek, termOfSequence, YEAR_WEEKS } from '@/domain/school-year';
import { anim, colors, ds } from '@/theme';

import { usePeriods } from '../classes/hooks/queries';

function useSequenceState(d: Department) {
  const periods = usePeriods();
  const closed = !!periods.data?.find((p) => p.sequence === d.currentSequence)?.closed;
  return { closed, term: termOfSequence(d.currentSequence) };
}

export function StatusPills({ department: d }: { department: Department }) {
  const { closed, term } = useSequenceState(d);
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          borderWidth: 1,
          borderColor: '#C9EBDA',
          backgroundColor: colors.greenBg,
          borderRadius: 999,
          paddingHorizontal: 10,
          paddingVertical: 5,
        }}
      >
        <View
          {...ds({ pulse: '1' })}
          style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.green }}
        />
        <AppText weight="bold" color={colors.green} style={{ fontSize: 11.5, lineHeight: 15 }}>
          En ligne
        </AppText>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          borderWidth: 1,
          borderColor: closed ? '#EBD9B4' : colors.border,
          backgroundColor: closed ? colors.amberBg : 'transparent',
          borderRadius: 8,
          paddingHorizontal: 10,
          paddingVertical: 6,
        }}
      >
        <Icon name={closed ? 'lock' : 'clock'} size={14} color={closed ? colors.amber : colors.accent} />
        <AppText
          weight="semibold"
          color={closed ? colors.amber : colors.textSoft}
          style={{ fontSize: 12, lineHeight: 16 }}
        >
          {`Séquence ${d.currentSequence} · ${closed ? 'clôturée' : `Trim. ${term}`}`}
        </AppText>
      </View>
    </>
  );
}

/** Card at the bottom of the navy sidebar: school week and how far the year has gone. */
export function YearCard({ department: d }: { department: Department }) {
  const week = schoolWeek(d.yearStart);
  return (
    <View
      style={{
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.sidebarBorder,
        backgroundColor: 'rgba(255,255,255,0.04)',
      }}
    >
      <AppText variant="label" color={colors.sidebarMuted}>
        Séquence en cours
      </AppText>
      <AppText weight="bold" color={colors.white} style={{ fontSize: 13, marginTop: 4 }}>
        {`Séquence ${d.currentSequence} · Trimestre ${termOfSequence(d.currentSequence)}`}
      </AppText>
      <View style={{ height: 5, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 999, marginTop: 10 }}>
        <View
          {...anim('barx')}
          style={{
            width: `${(week / YEAR_WEEKS) * 100}%`,
            height: 5,
            backgroundColor: colors.onNavySoft,
            borderRadius: 999,
          }}
        />
      </View>
      <AppText color={colors.sidebarMuted} style={{ fontSize: 11, marginTop: 6 }}>
        {`Semaine ${week} sur ${YEAR_WEEKS} · ${d.schoolYear}`}
      </AppText>
    </View>
  );
}

/** Phone account panel line with the séquence state. */
export function SequenceLine({ department: d }: { department: Department }) {
  const { closed, term } = useSequenceState(d);
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Icon name={closed ? 'lock' : 'clock'} size={18} color={closed ? colors.amber : colors.textSoft} />
      <AppText color={closed ? colors.amber : colors.text} style={{ flex: 1, fontSize: 14 }}>
        {`Séquence ${d.currentSequence} · ${closed ? 'clôturée' : `Trimestre ${term}`}`}
      </AppText>
    </View>
  );
}
