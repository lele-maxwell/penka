# app/ – the Penka application

Expo + React Native + TypeScript. Shipped first as a PWA (installable website) for phones and computers. A native Android app through Expo EAS only if needed (see docs/architecture/decisions/0003-pwa-first.md).
For now `app/` holds a one-screen starter (`src/app/Home.tsx`) so the checks and the Docker image have something to run. Real screens come with Phase 1.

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

## Planned folders

```text
app/
├── src/
│   ├── app/          screens and navigation (Expo Router: one file = one screen)
│   ├── components/   reusable pieces of interface (buttons, cards, charts)
│   ├── features/     one folder per feature (progression, séquences, rapport, analyses)
│   ├── hooks/        data access used by screens
│   ├── api/          calls to the backend
│   ├── db/           local SQLite storage for offline use
│   ├── sync/         sends local changes to the server and fetches updates
│   ├── theme/        colours, fonts, spacing (see docs/design/ui-guidelines.md)
│   └── i18n/         French texts
├── assets/           icons and images
└── tests/
```

## Rules for this folder

- Install packages with `npx expo install <package>`, not `npm install <package>`.
- Expo changes often: check the docs for the Expo version in `package.json` before using an API.
- Never edit `ios/` or `android/` by hand; they are generated.
- Screens never call the API directly: screen → hook → `api/` or `db/`.
- Every teacher action is saved to SQLite first, then synced.
- Before "done": `npx expo lint` and `npx tsc --noEmit` pass.
