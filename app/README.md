# app/ – the Penka application

Expo + React Native + TypeScript. Shipped first as a PWA (installable website) for phones and computers. A native Android app through Expo EAS only if needed (see docs/architecture/decisions/0003-pwa-first.md).
Screens are described in `docs/features/app-first-version.md`. Until the backend exists the app runs on a mock API with invented demo data (see `src/api/README.md` for the demo accounts).

## Commands

```sh
npm ci                # install exactly what package-lock.json lists
npm run web           # open the app in your browser
npm run typecheck     # TypeScript
npm run lint          # ESLint
npm run format:check  # Prettier (npm run format to fix)
npm test              # Jest
npm run build:web     # build the PWA into dist/
```

Node version: see `.nvmrc`.

## Folders

```text
app/
├── src/
│   ├── app/          routes (Expo Router: one file = one web address), tiny files
│   ├── features/     one folder per feature: screens, components and data hooks
│   ├── components/   shared interface kit, layout, charts, icons
│   ├── domain/       pure calculations and rules, no React
│   ├── api/          contract with the server; mock/ for now, http/ later
│   ├── hooks/        shared hooks
│   ├── theme/        colours, font, spacing (see docs/design/ui-guidelines.md)
│   └── i18n/         shared French texts
├── public/           files copied as they are into the web build (manifest.json)
└── tests/            Jest tests, same folder names as src/
```

`db/` and `sync/` (offline) are empty for now: offline comes near the end of the project.
Imports use `@/` for `src/`, for example `import { Button } from '@/components/ui'`.

## Rules for this folder

- Install packages with `npx expo install <package>`, not `npm install <package>`.
- Expo changes often: check the docs for the Expo version in `package.json` before using an API.
- Never edit `ios/` or `android/` by hand; they are generated.
- Screens never call the API directly: screen → hook → `api/` or `db/`.
- Offline (SQLite + sync) is deferred to near the end; until then hooks call `api/` directly.
- Before "done": `npx expo lint` and `npx tsc --noEmit` pass.
