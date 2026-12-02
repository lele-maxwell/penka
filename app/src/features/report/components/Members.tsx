// "Membres": every teacher of the department with grade, weekly hours and classes.
import { View } from 'react-native';

import type { Member } from '@/api';
import { AppText } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors } from '@/theme';

import type { ClassOverview } from '../../classes/hooks/useClassOverview';

export function Members({ members, classes }: { members: Member[]; classes: ClassOverview[] }) {
  const { isPhone } = useBreakpoint();
  if (isPhone) return <PhoneMembers members={members} classes={classes} />;
  return (
    <View style={{ borderWidth: 1, borderColor: '#DCE4F0' }}>
      {members.map((m, i) => {
        const own = classes.filter((c) => c.cls.teacherId === m.id);
        return (
          <View
            key={m.id}
            style={{
              flexDirection: 'row',
              borderTopWidth: i ? 1 : 0,
              borderColor: '#DCE4F0',
              paddingVertical: 7,
              paddingHorizontal: 8,
              gap: 8,
            }}
          >
            <AppText mono color={colors.muted} style={{ width: 20, fontSize: 12 }}>
              {i + 1}
            </AppText>
            <AppText weight="bold" color={colors.text} style={{ flex: 1.3, fontSize: 12 }}>
              {m.fullName}
            </AppText>
            <AppText color={colors.textSoft} style={{ flex: 0.6, fontSize: 12 }}>
              {m.grade || '—'}
            </AppText>
            <AppText
              color={colors.textSoft}
              style={{ flex: 0.6, fontSize: 12 }}
            >{`${own.reduce((s, c) => s + c.cls.hoursPerWeek, 0)} h`}</AppText>
            <AppText color={colors.textSoft} style={{ flex: 2, fontSize: 12 }}>
              {own.map((c) => c.cls.name).join(', ') || '—'}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

// Phones: name and weekly hours on one line, the classes below.
function PhoneMembers({ members, classes }: { members: Member[]; classes: ClassOverview[] }) {
  return (
    <View style={{ borderWidth: 1, borderColor: '#DCE4F0' }}>
      {members.map((m, i) => {
        const own = classes.filter((c) => c.cls.teacherId === m.id);
        return (
          <View key={m.id} style={{ borderTopWidth: i ? 1 : 0, borderColor: '#DCE4F0', padding: 10 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
              <AppText weight="bold" color={colors.text} style={{ fontSize: 13, flexShrink: 1 }}>
                {`${m.fullName}${m.grade ? ` · ${m.grade}` : ''}`}
              </AppText>
              <AppText
                mono
                color={colors.textSoft}
                style={{ fontSize: 12 }}
              >{`${own.reduce((s, c) => s + c.cls.hoursPerWeek, 0)} h`}</AppText>
            </View>
            <AppText color={colors.muted} style={{ fontSize: 12, marginTop: 2 }}>
              {own.map((c) => c.cls.name).join(', ') || '—'}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}
