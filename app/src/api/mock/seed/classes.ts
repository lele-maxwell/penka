// Demo classes (invented sizes).
import type { Level, SchoolClass } from '../../types';

const c = (
  id: string,
  departmentId: string,
  name: string,
  level: Level,
  teacherId: string,
  boys: number,
  girls: number,
  hoursPerWeek = 2,
): SchoolClass => ({ id, departmentId, name, level, teacherId, boys, girls, hoursPerWeek });

const D1 = 'd-collines';
const D2 = 'd-manguiers';

export const CLASSES: SchoolClass[] = [
  c('c-6e1', D1, '6e 1', '6e', 'm-tchoua', 22, 31),
  c('c-6e2', D1, '6e 2', '6e', 'm-tchoua', 20, 30),
  c('c-6e3', D1, '6e 3', '6e', 'm-kamga', 24, 28),
  c('c-5e1', D1, '5e 1', '5e', 'm-tchoua', 27, 45),
  c('c-5e2', D1, '5e 2', '5e', 'm-kamga', 26, 44),
  c('c-4eall', D1, '4e Allemand', '4e', 'm-fotso', 30, 38),
  c('c-4ees', D1, '4e Espagnol', '4e', 'm-fotso', 26, 27),
  c('c-3eall', D1, '3e Allemand', '3e', 'm-tchoua', 23, 35),
  c('c-3ees', D1, '3e Espagnol', '3e', 'm-fotso', 20, 41),
  c('c-2c', D1, '2nde C', '2nde', 'm-kamga', 28, 50),
  c('c-1c', D1, '1ère C', '1ère', 'm-nguemo', 18, 17),
  c('c-1d', D1, '1ère D', '1ère', 'm-nguemo', 16, 27, 6),
  c('c-tc', D1, 'Tle C', 'Tle', 'm-fotso', 19, 15),
  c('c-td', D1, 'Tle D', 'Tle', 'm-nguemo', 18, 36, 6),
  c('c2-6e', D2, '6e A', '6e', 'm-mbarga', 25, 29),
  c('c2-5e', D2, '5e A', '5e', 'm-mbarga', 24, 30),
  c('c2-4e', D2, '4e A', '4e', 'm-nguemo2', 22, 26),
  c('c2-3e', D2, '3e A', '3e', 'm-nguemo2', 21, 28),
];
