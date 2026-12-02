// Colour pairs used by badges, key numbers and card edges.
import { colors } from '@/theme';

export type Tone = 'navy' | 'blue' | 'ink' | 'green' | 'amber' | 'red' | 'grey';

export const toneLook: Record<Tone, { bg: string; fg: string; edge: string }> = {
  navy: { bg: colors.light, fg: colors.accent, edge: colors.accent },
  blue: { bg: colors.light, fg: colors.accent, edge: colors.accent },
  ink: { bg: '#E7ECF4', fg: colors.navy, edge: colors.navy },
  green: { bg: colors.greenBg, fg: colors.green, edge: colors.green },
  amber: { bg: colors.amberBg, fg: colors.amber, edge: colors.amberSolid },
  red: { bg: colors.redBg, fg: colors.red, edge: colors.red },
  grey: { bg: colors.mutedBg, fg: colors.muted, edge: colors.total },
};
