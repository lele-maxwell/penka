// Line icons drawn on a 24 x 24 grid. Add a new icon here, then use <Icon name="..." />.
import { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';

export const iconPaths = {
  home: (
    <>
      <Path d="M3 10.5 12 3l9 7.5" />
      <Path d="M5 9.5V21h14V9.5" />
      <Path d="M10 21v-6h4v6" />
    </>
  ),
  chart: (
    <>
      <Line x1="4" y1="20" x2="20" y2="20" />
      <Rect x="6" y="11" width="3" height="7" />
      <Rect x="11" y="6" width="3" height="12" />
      <Rect x="16" y="13" width="3" height="5" />
    </>
  ),
  route: (
    <>
      <Circle cx="6" cy="19" r="2" />
      <Circle cx="18" cy="5" r="2" />
      <Path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8" />
    </>
  ),
  file: (
    <>
      <Path d="M14 3H6v18h12V7z" />
      <Path d="M14 3v4h4" />
      <Line x1="9" y1="12" x2="15" y2="12" />
      <Line x1="9" y1="16" x2="15" y2="16" />
    </>
  ),
  users: (
    <>
      <Circle cx="9" cy="8" r="3.5" />
      <Path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
      <Circle cx="17.5" cy="9" r="2.5" />
      <Path d="M17 14.5c2.4.2 4 1.8 4.5 4.5" />
    </>
  ),
  grid: (
    <>
      <Rect x="3" y="3" width="7" height="7" />
      <Rect x="14" y="3" width="7" height="7" />
      <Rect x="3" y="14" width="7" height="7" />
      <Rect x="14" y="14" width="7" height="7" />
    </>
  ),
  edit: (
    <>
      <Path d="M4 20h4L19 9l-4-4L4 16z" />
      <Path d="M13 7l4 4" />
    </>
  ),
  check: <Polyline points="4 12 10 18 20 6" />,
  close: (
    <>
      <Line x1="6" y1="6" x2="18" y2="18" />
      <Line x1="18" y1="6" x2="6" y2="18" />
    </>
  ),
  plus: (
    <>
      <Line x1="12" y1="5" x2="12" y2="19" />
      <Line x1="5" y1="12" x2="19" y2="12" />
    </>
  ),
  alert: (
    <>
      <Path d="M12 3 2 20h20z" />
      <Line x1="12" y1="10" x2="12" y2="14" />
      <Line x1="12" y1="17" x2="12" y2="17.5" />
    </>
  ),
  logout: (
    <>
      <Path d="M15 4h4v16h-4" />
      <Path d="M10 8l-4 4 4 4" />
      <Line x1="6" y1="12" x2="15" y2="12" />
    </>
  ),
  download: (
    <>
      <Path d="M12 4v11" />
      <Polyline points="7 10 12 15 17 10" />
      <Line x1="4" y1="20" x2="20" y2="20" />
    </>
  ),
  clock: (
    <>
      <Circle cx="12" cy="12" r="9" />
      <Polyline points="12 7 12 12 15 14" />
    </>
  ),
  lock: (
    <>
      <Rect x="5" y="11" width="14" height="10" rx="2" />
      <Path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  unlock: (
    <>
      <Rect x="5" y="11" width="14" height="10" rx="2" />
      <Path d="M8 11V8a4 4 0 0 1 7.5-2" />
    </>
  ),
  shield: (
    <>
      <Path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" />
      <Polyline points="8.5 12 11 14.5 15.5 10" />
    </>
  ),
  arrowRight: (
    <>
      <Line x1="4" y1="12" x2="20" y2="12" />
      <Polyline points="14 6 20 12 14 18" />
    </>
  ),
  arrowLeft: (
    <>
      <Line x1="20" y1="12" x2="4" y2="12" />
      <Polyline points="10 6 4 12 10 18" />
    </>
  ),
  chevronDown: <Polyline points="6 9 12 15 18 9" />,
  menu: (
    <>
      <Line x1="4" y1="7" x2="20" y2="7" />
      <Line x1="4" y1="12" x2="20" y2="12" />
      <Line x1="4" y1="17" x2="20" y2="17" />
    </>
  ),
  book: (
    <>
      <Path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z" />
      <Path d="M20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z" />
    </>
  ),
  layers: (
    <>
      <Path d="M12 3 2 8l10 5 10-5z" />
      <Path d="M2 13l10 5 10-5" />
    </>
  ),
  trend: (
    <>
      <Polyline points="3 17 9 11 13 15 21 7" />
      <Polyline points="15 7 21 7 21 13" />
    </>
  ),
  send: (
    <>
      <Line x1="22" y1="2" x2="11" y2="13" />
      <Polyline points="22 2 15 22 11 13 2 9 22 2" />
    </>
  ),
  mail: (
    <>
      <Rect x="3" y="5" width="18" height="14" rx="2" />
      <Polyline points="3 7 12 13 21 7" />
    </>
  ),
  building: (
    <>
      <Rect x="4" y="3" width="16" height="18" rx="1" />
      <Line x1="9" y1="7" x2="9" y2="7.5" />
      <Line x1="15" y1="7" x2="15" y2="7.5" />
      <Line x1="9" y1="11" x2="9" y2="11.5" />
      <Line x1="15" y1="11" x2="15" y2="11.5" />
      <Path d="M10 21v-4h4v4" />
    </>
  ),
  swap: (
    <>
      <Polyline points="16 3 20 7 16 11" />
      <Line x1="4" y1="7" x2="20" y2="7" />
      <Polyline points="8 21 4 17 8 13" />
      <Line x1="20" y1="17" x2="4" y2="17" />
    </>
  ),
  printer: (
    <>
      <Path d="M6 9V3h12v6" />
      <Rect x="3" y="9" width="18" height="8" rx="2" />
      <Rect x="7" y="14" width="10" height="7" />
    </>
  ),
  user: (
    <>
      <Circle cx="12" cy="8" r="4" />
      <Path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
    </>
  ),
  trash: (
    <>
      <Polyline points="4 7 20 7" />
      <Path d="M9 7V4h6v3" />
      <Path d="M6 7l1 14h10l1-14" />
    </>
  ),
  target: (
    <>
      <Circle cx="12" cy="12" r="9" />
      <Circle cx="12" cy="12" r="5" />
      <Circle cx="12" cy="12" r="1" />
    </>
  ),
  sparkle: (
    <>
      <Path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <Path d="M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z" />
    </>
  ),
  flask: (
    <>
      <Path d="M9 3h6" />
      <Path d="M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />
      <Line x1="7" y1="15" x2="17" y2="15" />
    </>
  ),
  wifi: (
    <>
      <Path d="M5 13a10 10 0 0 1 14 0" />
      <Path d="M8.5 16.5a5 5 0 0 1 7 0" />
      <Path d="M2 9.5a15 15 0 0 1 20 0" />
      <Circle cx="12" cy="20" r="0.8" />
    </>
  ),
  wifiOff: (
    <>
      <Line x1="3" y1="3" x2="21" y2="21" />
      <Path d="M8.5 16.5a5 5 0 0 1 7 0" />
      <Path d="M5 13a10 10 0 0 1 5-2.7" />
      <Path d="M19 13a10 10 0 0 0-2.4-1.7" />
      <Circle cx="12" cy="20" r="0.8" />
    </>
  ),
  search: (
    <>
      <Circle cx="11" cy="11" r="7" />
      <Line x1="20" y1="20" x2="16" y2="16" />
    </>
  ),
  panel: (
    <>
      <Rect x="3" y="4" width="18" height="16" rx="2" />
      <Line x1="9" y1="4" x2="9" y2="20" />
    </>
  ),
  phone: (
    <>
      <Rect x="7" y="2" width="10" height="20" rx="2" />
      <Line x1="11" y1="18" x2="13" y2="18" />
    </>
  ),
  refresh: (
    <>
      <Polyline points="21 4 21 10 15 10" />
      <Path d="M20 15a8 8 0 1 1-1.9-8.3L21 10" />
    </>
  ),
  bell: (
    <>
      <Path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
      <Path d="M10 20a2 2 0 0 0 4 0" />
    </>
  ),
};

export type IconName = keyof typeof iconPaths;
