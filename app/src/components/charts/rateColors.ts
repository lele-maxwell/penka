// Colour of a success rate: green from 50 %, amber from 30 %, red below (same rule as domain/rates).
import { colors } from '@/theme';

export const rateColor = (t: number) => (t >= 50 ? colors.green : t >= 30 ? colors.amberSolid : colors.red);
export const rateText = (t: number) => (t >= 50 ? colors.green : t >= 30 ? colors.amber : colors.red);
