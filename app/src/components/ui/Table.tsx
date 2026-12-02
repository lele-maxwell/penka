// Simple data table: grey header row, hover on rows, numbers lined up. Scrolls sideways on phones.
import { useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icons/Icon';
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
  if (!isPhone || head.length <= 3) return body;
  // Phones: no sideways scrolling. Each row shows its first and last cell; tap it for the rest.
  return (
    <View>
      {rows.map((r, ri) => (
        <PhoneRow key={ri} head={head} row={r} first={ri === 0} />
      ))}
    </View>
  );
}

function PhoneRow({ head, row, first }: { head: string[]; row: Cell[]; first: boolean }) {
  const [open, setOpen] = useState(false);
  const show = (v: Cell) =>
    typeof v === 'string' || typeof v === 'number' ? (
      <AppText mono={typeof v === 'number'} color={colors.text} style={{ fontSize: 13 }}>
        {v}
      </AppText>
    ) : (
      v
    );
  const last = row.length - 1;
  return (
    <View style={{ borderTopWidth: first ? 0 : 1, borderColor: '#EDF1F6' }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48, paddingHorizontal: 4 }}
      >
        <View style={{ flex: 1, minWidth: 0 }}>
          {typeof row[0] === 'string' || typeof row[0] === 'number' ? (
            <AppText weight="semibold" color={colors.text} numberOfLines={1}>
              {row[0]}
            </AppText>
          ) : (
            row[0]
          )}
        </View>
        {show(row[last])}
        <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
          <Icon name="chevronDown" size={14} color={colors.muted} />
        </View>
      </Pressable>
      {open ? (
        <View
          style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 4, paddingBottom: 12 }}
        >
          {row.slice(1, last).map((v, i) => (
            <View
              key={i}
              style={{
                flexBasis: '30%',
                flexGrow: 1,
                backgroundColor: colors.background,
                borderRadius: 8,
                padding: 8,
              }}
            >
              <AppText variant="small" style={{ fontSize: 11 }}>
                {head[i + 1]}
              </AppText>
              {show(v)}
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
