// Penka colours (docs/design/ui-guidelines.md). Never bright blue, never pink.
export const colors = {
  // Identity
  navy: '#172440',
  navyDark: '#111B31',
  accent: '#34548F',
  sky: '#B9C6E0', // light accent on navy
  light2: '#D9DFEB',
  white: '#FFFFFF',

  // Surfaces and text
  background: '#F4F5F8',
  card: '#FFFFFF',
  text: '#131B2E',
  textSoft: '#3A4257',
  muted: '#636B7E',
  border: '#E2E5EC',
  light: '#EDF0F6',
  mutedBg: '#EEF0F4',

  // Navy sidebar
  sidebarText: '#C9D0DE',
  sidebarMuted: '#8C95AB',
  sidebarActive: 'rgba(255,255,255,0.08)',
  sidebarHover: 'rgba(255,255,255,0.05)',
  sidebarBorder: 'rgba(255,255,255,0.08)',
  onNavySoft: '#9DB0D6',

  // States
  green: '#1E7A4F',
  greenBg: '#E5F2EB',
  amber: '#9A6408',
  amberSolid: '#C98A1E',
  amberBg: '#F8EFDC',
  red: '#B3352B',
  redBg: '#F7E8E5',
  rowHover: '#F4F6FA',
  tableHead: '#F8FAFC',
  placeholder: '#9AA2B3',

  // Charts (validated pair: colour-blind safe, contrast at least 3:1)
  boys: '#3A5FA8',
  girls: '#B8860B',
  total: '#A3ABBB',
} as const;

export type ColorName = keyof typeof colors;
