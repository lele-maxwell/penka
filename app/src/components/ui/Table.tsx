// Simple data table: grey header row, hover on rows, numbers lined up. Scrolls sideways on phones.
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { useBreakpoint } from '@/hooks/useBreakpoint';
import { colors, ds } from '@/theme';

import { AppText } from './AppText';

type Align = 'left' | 'right' | 'center';
type Cell = string | number | ReactNode;

type Props = { head: string[]; rows: Cell[][]; flex?: number[]; align?: Align[]; minWidth?: number };

export function Table({ head, rows, flex, align, minWidth }: Props) {
  const { isPhone } = useBreakpoint();
  const fl = flex ?? head.map(() => 1);
  const al = align ?? head.map((_, i) => (i === 0 ? 'left' : 'center'));
  const mw = minWidth ?? (head.length > 4 ? head.length * 82 : undefined);

  const cell = (v: Cell, i: number, isHead = false) => (
    <View
      key={i}
      style={{
        flex: fl[i],
        paddingHorizontal: 8,
        alignItems: al[i] === 'left' ? 'flex-start' : al[i] === 'right' ? 'flex-end' : 'center',
      }}
    >
      {typeof v === 'string' || typeof v === 'number' ? (
        isHead ? (
          <AppText variant="label" style={{ fontSize: 11.5, textAlign: al[i] }}>
            {v}
          </AppText>
        ) : (
          <AppText
            mono={typeof v === 'number'}
            weight={i === 0 ? 'semibold' : 'regular'}
            color={colors.text}
            style={{ fontSize: 13, textAlign: al[i] }}
          >
            {v}
          </AppText>
        )
      ) : (
        v
      )}
    </View>
  );

  const body = (
    <View style={mw ? { minWidth: mw, width: '100%' } : undefined}>
      <View
        style={{
          flexDirection: 'row',
          paddingVertical: 10,
          borderBottomWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.tableHead,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
        }}
      >
        {head.map((h, i) => cell(h, i, true))}
      </View>
      {rows.map((r, ri) => (
        <View
          key={ri}
          {...ds({ row: '1' })}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 11,
            borderBottomWidth: ri === rows.length - 1 ? 0 : 1,
            borderColor: '#EDF1F6',
          }}
        >
          {r.map((v, i) => cell(v, i))}
        </View>
      ))}
    </View>
  );
  if (!isPhone || !mw) return body;
  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -16 }}
        contentContainerStyle={{ paddingHorizontal: 16, minWidth: '100%' }}
      >
        {body}
      </ScrollView>
      <AppText variant="small" align="right" style={{ fontSize: 11.5, marginTop: 8 }}>
        Faites glisser le tableau →
      </AppText>
    </View>
  );
}
