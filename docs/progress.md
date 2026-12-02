# Roadmap and progress

Work on the first unchecked item. Tick it (`[x]`) when it is done.

## Phase 0 – Foundations
- [x] Clickable prototype with fake data (`prototype/`)
- [x] Repository structure and rules
- [x] Confirm backend stack (decision 0001)
- [x] Choose login and database: Supabase (decision 0002)
- [x] Frontend architecture, PWA first (decision 0003)
- [x] Packaging: two Docker images (decision 0004)
- [x] Open Penka to any school and subject: departments (decision 0005)
- [x] Offline sync rules (latest wins + history; HOD can close a séquence)
- [x] Safety checks on every pull request (secrets, local-only files, commit rules, docs)
- [x] Checks for app and backend on every pull request (CI), with tiny starters in `app/` and `backend/`
- [x] Dockerfiles, docker-compose, image build and publish (CD)
- [ ] Protect `main`: changes only through pull requests with green checks
- [ ] Review backend draft and data model draft with the owner
- [ ] Data model written in `architecture/data-model.md`

## Phase 1 – Teacher basics (offline)
- [x] Set up the Expo app in `app/` (Expo Router, interface kit, welcome page)
- [ ] Local SQLite storage (deferred to near the end)
- [x] Teacher: tick lessons done against the fiches de progression (app, on the mock API)
- [x] Teacher: enter class counts per séquence (app, on the mock API)

## Phase 2 – Server and sync
- [x] App: sign-in, HOD sign-up, invitations and department switcher on a mock API (`app/src/api/mock/`)
- [ ] Set up the Rust backend in `backend/`
- [ ] Create the Supabase project; HOD sign-up, department creation, teacher invitations
- [ ] Load national fiches (SVTEEHB first)
- [ ] Sync between app and server

## Phase 3 – HOD and reports
- [x] HOD dashboard (app, on the mock API; server part comes with the backend)
- [x] "Analyses et statistiques" tab (app, on the mock API; server part comes with the backend)
- [x] Generated Rapport du Conseil d'Enseignement (app, on the mock API; server part comes with the backend)

## Phase 4 – Release
- [x] Docker images for app and API, and a docker-compose.yml (decision 0004)
- [ ] Choose hosting (see architecture/deployment.md) and deploy
- [ ] Publish the PWA (installable on phones and computers)
- [ ] Native Android app with Expo EAS (only if needed, see decision 0003)
