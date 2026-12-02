# Frontend architecture (`app/`)

**Status:** agreed in discussion, 2026-11-24
**Focus now:** the **web** version, shipped as a **PWA**: installable on phones and computers (see `decisions/0003-pwa-first.md`). A native Android app from the same code comes later, only if needed.
All users (teachers and HOD) can use either the web or the phone app.

## 1. Technology

| Need | Choice | Why |
|---|---|---|
| Framework | Expo + React Native + TypeScript | One codebase: PWA now, native Android later if needed |
| Navigation | Expo Router | One file = one screen; real web links (`/enseignant/progression`) |
| Local storage (offline) | SQLite via `expo-sqlite`, queries with Drizzle | Screens work without internet. **Deferred to near the end** (owner, 2026-12-01) |
| Login | Supabase client (sign-in only) | See decision 0002 |
| Shared state | React context | Small app, no extra library needed |
| Form checks | Zod | Clear rules, e.g. "≥ 10" cannot exceed "évalués" |
| Charts and UI | Own interface kit in `src/components/`, charts with react-native-svg | Same look the owner approved in the demo |
| Font | Plus Jakarta Sans (`@expo-google-fonts`) | Shipped with the app, no call to Google at run time |
| Data before the backend exists | Mock API in `src/api/mock/` | Same functions as the future Rust API, so the swap is one folder |
| Tests | Jest + React Native Testing Library | Logic and key screens |

## 2. How data flows
```mermaid
flowchart LR
    Screen["Screen"] --> Hook["Hook"]
    Hook --> Local[("Local SQLite<br/>always")]
    Local <--> Sync["sync/<br/>when online"]
    Sync <--> API["Rust API"]
    API --> DB[("Supabase PostgreSQL")]
```
- Screens **never** call the server directly. They read and write local storage through hooks.
- `sync/` sends local changes and pulls updates in the background.
- Login is the only direct call to Supabase.

## 3. Screens (first version)

| Route | Who | Purpose |
|---|---|---|
| `/` | everyone | Welcome page |
| `/connexion` | everyone | Sign in |
| `/inscription` | new HOD | Create account and department, invite teachers |
| `/invitation/[code]` | invited teacher | Join a department |
| `/departements` | signed in | Pick a department (several departments) |
| `/enseignant` | teacher | Dashboard (light) |
| `/enseignant/progression` | teacher | Tick lessons done against the fiches |
| `/enseignant/sequences` | teacher | Enter class counts per séquence |
| `/enseignant/statistiques` | teacher | Own statistics |
| `/hod` | HOD | Department dashboard (light) |
| `/hod/analyses` | HOD | "Analyses et statistiques" |
| `/hod/rapport` | HOD | Rapport du CE, "Rédigé par le système" |
| `/hod/gestion` | HOD | Teachers and invitations, classes, séquences (open / closed) |

Full description: `docs/features/app-first-version.md`.

A teacher who opens a `/hod` page is sent back to `/enseignant`. The server also refuses: hiding a page is never the only protection.

## 4. Web-specific points
- The web version is a static site (HTML + JS) built with `npx expo export --platform web`. No server is needed for the website itself.
- Offline on the web: `expo-sqlite` on web is newer than on phones and needs two special HTTP headers (COOP/COEP) from the web host. **To verify first** on our Expo version. Fallback if it is not reliable: the PWA is online-only at first, and offline comes with the native Android app.
- PWA pieces: web app manifest (name, icon, navy colour), service worker (opens offline, quiet updates), HTTPS, install button. Details in `decisions/0003-pwa-first.md`.
- Login session on the web is kept in browser storage; on the phone, in secure storage.
- Layout: designed at 360 px wide first, then widened for laptops (sidebar on large screens, top bar on phones).

## 5. Folder map
```text
app/src/
├── app/          routes only (Expo Router). Each file picks a screen from features/
├── features/     one folder per feature: screens, their own components, their data hooks
├── components/   shared interface: ui/ kit, layout/ (sidebar, page), charts/, feedback/, icons/, brand/
├── domain/       pure calculations and rules (success rates, progress status, form checks). No React
├── api/          the only door to data: contract (types + functions), mock/ now, http/ later
├── hooks/        shared hooks (screen size, loading data, saving data)
├── theme/        colours, font, spacing
└── i18n/         shared French texts
```
Each folder has a README. Rule of thumb: a file does one job and stays under about 300 lines.

Data path: **screen → feature hook → `api/`**. Pure rules (for example "≥ 10 cannot be more than évalués") live in `domain/` so the screens, the tests and later the sync code share them.

## 6. Open points
- Confirm web offline (section 4) before Phase 1 ends.
- Oldest Android phone teachers use (affects performance targets later).
