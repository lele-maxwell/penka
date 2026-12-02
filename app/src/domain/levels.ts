import type { Level } from '@/api/types';

/** School levels in order, from 6e to Terminale. */
export const LEVELS: Level[] = ['6e', '5e', '4e', '3e', '2nde', '1ère', 'Tle'];

/** 3e, 1ère and Tle end with a national exam. */
export const isExamLevel = (l: Level) => l === '3e' || l === '1ère' || l === 'Tle';
