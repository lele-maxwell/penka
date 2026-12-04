// Penka colours (docs/design/ui-guidelines.md). Navy, pale blue-grey and greys. Never bright blue, never pink.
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

  // States. Calm palette: navy, pale blue-grey and greys. Only real problems (under 30 %, "En retard")
  // use the muted red, and only as text, a thin outline or a small dot, never as a big fill.
  // The old green / amber names stay so screens keep working, but they now point to calm colours.
  alert: '#8E3B3B',
  alertBg: '#F6F0F0',
  red: '#8E3B3B',
  redBg: '#F6F0F0',
  green: '#172440',
  greenBg: '#EEF0F4',
  amber: '#3A4257',
  amberSolid: '#8A93A6',
  amberBg: '#EEF0F4',
  pale: '#B9C6E0',
  // Only for the wifi icon when online (owner's choice). Lighter version on the navy phone bar.
  online: '#2E7D4F',
  onlineOnNavy: '#5BBE8A',
  rowHover: '#F4F6FA',
  tableHead: '#F8FAFC',
  placeholder: '#9AA2B3',

  // Charts: navy and pale blue-grey (labels tell which is which), total in mid grey.
  boys: '#172440',
  girls: '#B9C6E0',
  total: '#8A93A6',
} as const;

export type ColorName = keyof typeof colors;
