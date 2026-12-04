// Badge, key-number and card-edge tones. Everything is neutral (navy or grey text on very light grey);
// only 'red' marks a real problem, with the muted red text.
import { colors } from '@/theme';

export type Tone = 'navy' | 'blue' | 'ink' | 'green' | 'amber' | 'red' | 'grey';

const neutral = { bg: colors.mutedBg, fg: colors.textSoft, edge: colors.navy };

export const toneLook: Record<Tone, { bg: string; fg: string; edge: string }> = {
  navy: { ...neutral, fg: colors.navy },
  blue: { ...neutral, fg: colors.navy },
  ink: { ...neutral, fg: colors.navy },
  green: neutral,
  amber: neutral,
  grey: { ...neutral, fg: colors.muted },
  red: { bg: colors.alertBg, fg: colors.alert, edge: colors.alert },
};
