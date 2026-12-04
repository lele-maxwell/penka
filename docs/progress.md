# Progress and updates

This file is the one place to see **where Penka is**: what we are building, what we decided, what is done, what comes next, and a dated log of every step.

Last updated: 2026-12-04.

## How to update this file

Do this at the end of every piece of work (AGENTS.md, section 7):

1. **Roadmap**: tick the item (`[x]`) when it is merged into `develop`. If it is built but still waiting for review, leave it unticked and write "in review" with the pull request number.
2. **Log**: add one line at the top of the log, with the date (`YYYY-MM-DD`) and what changed, in plain words. Mention the pull request number if there is one.
3. **Where we are now**: change these few lines if the big picture moved (for example, a new phase started).
4. Change "Last updated" above.

Keep it short and simple. No real student results, no real school names and no people's names: this repository is public.

## Where we are now

- The **design and rules** are written down (`docs/`), and the **automatic checks** (CI/CD) run on every pull request.
- The **first version of the app** (all screens, working on fake data) is merged into `develop` (#16 to #19), and its look now matches the prototype (#21). It shows an online / offline icon in the top bar.
- **Next big step**: the Rust server (backend), then connecting it to Supabase so the app uses real data instead of fake data.

## What Penka is

Penka is a tool for heads of department (HOD) and their teachers, in Cameroonian secondary schools.

- **Any school, any subject.** A HOD signs up, creates their department, and invites their teachers.
- **Departments never see each other**, even inside the same school. There is no school-wide view and no school admin.
- A teacher can belong to **several departments** (same school or different schools).
- **National fiches de progression** are loaded by Penka, per subject. Users do not write their own.
- **Class counts only.** After each séquence, a teacher enters how many students were evaluated (girls / boys) and how many got 10 or more (girls / boys). **No student names and no individual marks**, ever.
- Penka computes success rates (girls / boys) and prepares the *Rapport du Conseil d'Enseignement*.
- The interface is in **French**.

## Decisions taken

Each big choice has its own note in `architecture/decisions/`.

| Topic | What we chose | Note |
|---|---|---|
| Backend | Rust, with Axum (web server) and SQLx (database access) | 0001 |
| Login, database, files | Supabase (hosted PostgreSQL + login) | 0002 |
| App | Expo + React Native, shipped first as an installable web app (PWA). Native Android later, only if needed | 0003 |
| Packaging | Two Docker images: the app (served by Caddy) and the API | 0004 |
| Open to all schools | Departments, fully isolated from each other | 0005 |
| Git flow | Feature branch → pull request to `develop` (all checks green) → pull request from `develop` to `main`. Every merge into `main` is a release and publishes the images to ghcr.io | `architecture/ci-cd.md` |
| Offline use | Rules written (latest change wins, with a history; HOD can close a séquence). **Building it is postponed** until near the end | `architecture/offline-sync.md` |

**Still open**

- Should HOD sign-up be **open to anyone** or **approved first**? Not decided yet.
- **Hosting**: where to run Penka. To choose later: the cheapest, fastest and most efficient option (`architecture/deployment.md`).

## Roadmap

Work on the first unchecked item. Tick it (`[x]`) when it is merged into `develop`.

### Phase 0 – Foundations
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
- [x] Toolchain update: Node 26, Rust 1.100, grouped Dependabot updates (#15)
- [ ] Protect `main`: changes only through pull requests with green checks
- [ ] Review backend draft and data model draft with the owner
- [ ] Data model written in `architecture/data-model.md`

### Phase 1 – Teacher basics
- [x] Set up the Expo app in `app/` (Expo Router, interface kit, welcome page) (#16)
- [x] Teacher: tick lessons done against the fiches de progression (on fake data) (#18)
- [x] Teacher: enter class counts per séquence (on fake data) (#18)
- [x] Teacher: "Mon rapport", written from their own classes (on fake data) (#21)

### Phase 2 – Server and real data
- [x] Sign-in, HOD sign-up, invitations and department switcher (screens on fake data) (#17)
- [ ] Set up the Rust backend in `backend/`, following the same contract as the fake API (`app/src/api/contract.ts`)
- [ ] Create the Supabase project and connect it to the backend
- [ ] Load national fiches (SVTEEHB first)
- [ ] Switch the app from fake data to the real backend

### Phase 3 – HOD and reports
- [x] HOD dashboard (on fake data; server part comes with the backend) (#19)
- [x] "Analyses et statistiques" tab (on fake data; server part comes with the backend) (#19)
- [x] Generated Rapport du Conseil d'Enseignement (on fake data; server part comes with the backend) (#19)

### Phase 4 – Offline (postponed, near the end)
- [ ] Local storage on the device (SQLite)
- [ ] Sync between app and server

### Phase 5 – Release
- [x] Docker images for app and API, and a docker-compose.yml (decision 0004)
- [ ] Choose hosting (see `architecture/deployment.md`) and deploy
- [ ] Publish the PWA (installable on phones and computers)
- [ ] Native Android app with Expo EAS (only if needed, see decision 0003)

## Log

Newest first. One line per step.

- **2026-12-04** – The app now matches the prototype (#21): theme, home, sign-in and sign-up pages, teacher space, HOD dashboard, analyses, CE report and department management. Calmer colours, less text (details on tap), no sideways scrolling on phones, one clear department selector, an online / offline icon in the top bar, and "Mon rapport" for teachers. Merged into `develop`.
- **2026-12-02** – Pull requests #16 to #19 merged into `develop`, in order.
- **2026-12-02** – Updated `pin-project-lite` in the backend, because the old version was withdrawn from crates.io and the dependency check failed.
- **2026-12-02** – Added this progress summary, the "how to update" note and this log.
- **2026-12-02** – First version of the app built on fake data, as 4 pull requests to merge in order: #16 base (navigation, colours, interface kit, welcome page), #17 sign-in, HOD sign-up, invitations and department switcher, #18 teacher screens (dashboard, progression, séquence counts, statistics), #19 HOD screens (dashboard, analyses, CE report, management). All checks passed.
- **2026-12-01** – Moved to Node 26 and Rust 1.100; Dependabot now groups its updates (#15). Merged the safe Dependabot updates (#7 to #12).
- **2026-12-01** – First release from `develop` to `main` (#4).
- **2026-12-01** – Docker images, and publishing them to ghcr.io on every merge to `main` (#3).
- **2026-12-01** – Tiny app and API starters, with checks for frontend and backend (#2).
- **2026-12-01** – Safety checks on pull requests (forbidden files, commit rules, secrets, vulnerable libraries) and the `develop` → `main` flow (#1).
- **2026-12-01** – Scope opened to any school and subject: HODs register and create isolated departments (decision 0005). Offline work postponed to near the end. New clickable demo matching this plan.
- **2026-11-24** – Repository created with its structure, rules (`AGENTS.md`) and documentation.
- **2026-11-23** – Proposal, first version spec and the first clickable demo with fake data. Decided: class counts only, no student names or marks. Chose the deep navy and white look.
