// Colour of a success rate: navy, or the muted red under 30 % (a real problem).
import { colors } from '@/theme';

export const rateColor = (t: number) => (t >= 30 ? colors.navy : colors.alert);
export const rateText = (t: number) => (t >= 30 ? colors.text : colors.alert);
