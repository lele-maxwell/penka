// Web-only CSS layer: keyframes, hover and press feedback, scrollbars.
// Elements opt in through `dataSet` (react-native-web renders it as data-* attributes, see motion.ts).
// On phones (native) the attributes are ignored, so nothing changes there.
import { Platform } from 'react-native';

const CSS = `
:root { --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1); }
html, body, #root { background: #F4F5F8; }
#root, #root * { -webkit-font-smoothing: antialiased; }
#root [data-mono], #root [data-mono] * { font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
::selection { background: rgba(23,36,64,0.14); }
*::-webkit-scrollbar { width: 10px; height: 10px; }
*::-webkit-scrollbar-thumb { background: #CBD4E1; border-radius: 999px; border: 3px solid transparent; background-clip: content-box; }
*::-webkit-scrollbar-thumb:hover { background: #A9B6C8; border: 3px solid transparent; background-clip: content-box; }

@keyframes pk-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes pk-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pk-panel { from { opacity: 0; transform: translateX(28px) scale(0.97); } to { opacity: 1; transform: none; } }
@keyframes pk-grow-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes pk-grow-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes pk-reveal-x { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes pk-spin-in { from { opacity: 0; transform: rotate(-90deg) scale(0.9); } to { opacity: 1; transform: none; } }
@keyframes pk-pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(23,130,87,0.45); } 50% { box-shadow: 0 0 0 6px rgba(23,130,87,0); } }
@keyframes pk-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes pk-toast { from { opacity: 0; transform: translateY(14px) scale(0.98); } to { opacity: 1; transform: none; } }
@keyframes pk-pop { 0% { transform: scale(0.6); } 60% { transform: scale(1.12); } 100% { transform: scale(1); } }
@keyframes pk-wifi { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.55; transform: scale(0.9); } }
@keyframes pk-blob { 0%, 100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-30px, 20px) scale(1.08); } }

[data-a="up"] { animation: pk-up 600ms var(--ease-out-expo) both; }
[data-a="fade"] { animation: pk-fade 500ms ease-out both; }
[data-a="panel"] { animation: pk-panel 750ms var(--ease-out-expo) 200ms both; }
[data-a="bar"] { transform-origin: bottom; animation: pk-grow-y 800ms var(--ease-out-expo) both; }
[data-a="barx"] { transform-origin: left; animation: pk-grow-x 900ms var(--ease-out-expo) both; }
[data-a="reveal"] { animation: pk-reveal-x 1100ms var(--ease-out-expo) 150ms both; }
[data-a="spin"] { animation: pk-spin-in 900ms var(--ease-out-expo) both; }
[data-a="float"] { animation: pk-float 6s ease-in-out infinite; }
[data-a="toast"] { animation: pk-toast 380ms var(--ease-out-expo) both; }
[data-a="pop"] { animation: pk-pop 320ms var(--ease-out-expo) both; }
[data-a="blob"] { animation: pk-blob 14s ease-in-out infinite; }
[data-a="wifi"] { animation: pk-wifi 2.4s ease-in-out infinite; }
[data-d="1"] { animation-delay: 60ms !important; } [data-d="2"] { animation-delay: 120ms !important; }
[data-d="3"] { animation-delay: 180ms !important; } [data-d="4"] { animation-delay: 240ms !important; }
[data-d="5"] { animation-delay: 300ms !important; } [data-d="6"] { animation-delay: 360ms !important; }
[data-d="7"] { animation-delay: 420ms !important; } [data-d="8"] { animation-delay: 480ms !important; }
[data-d="9"] { animation-delay: 540ms !important; } [data-d="10"] { animation-delay: 600ms !important; }

[data-pulse] { animation: pk-pulse 2s ease-in-out infinite; }
[data-lift] { transition: transform 220ms var(--ease-out-expo), box-shadow 220ms var(--ease-out-expo), border-color 220ms ease; }
[data-lift]:hover { transform: translateY(-3px); box-shadow: 0 10px 28px -8px rgba(23,36,64,0.18), 0 2px 6px -2px rgba(23,36,64,0.06) !important; border-color: #C9D0DE !important; }
[data-press] { transition: transform 160ms var(--ease-out-expo), background-color 160ms ease, box-shadow 200ms ease, border-color 160ms ease; cursor: pointer; }
[data-press]:active { transform: scale(0.97); }
[data-nav] { transition: background-color 180ms ease, color 180ms ease; }
[data-row] { transition: background-color 160ms ease; }
[data-row]:hover { background-color: #F4F6FA !important; }
[data-bar-hover] { transition: filter 160ms ease, opacity 160ms ease; }
[data-bar-hover]:hover { filter: brightness(1.12); }
[data-ink-bg] { background: linear-gradient(160deg, #1C2C4E 0%, #172440 55%, #121D35 100%); }
[data-blur] { backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
[data-glow] { filter: blur(90px); }
[data-input]:focus { outline: none; border-color: #172440 !important; box-shadow: 0 0 0 4px rgba(23,36,64,0.10); }
input:focus, textarea:focus { outline: none; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; animation-delay: 0ms !important; transition-duration: 1ms !important; }
}
`;

/** Adds the CSS once, on the web only. Called from the root layout. */
export function installWebStyles() {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  if (document.getElementById('penka-css')) return;
  const style = document.createElement('style');
  style.id = 'penka-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}
