# Feature: first version of the app (frontend)

**Status:** approved (owner asked to build the whole frontend first, 2026-12-01)
**Date:** 2026-12-01

## Who needs it and why
Teachers and heads of department (HOD) need the real app, not only the clickable demo. The backend comes next, so the app is built now against a **mock API** (fake data kept in memory) that has the same shape as the future Rust API. Swapping the mock for the real server later changes one folder (`app/src/api/`), not the screens.

## What the user does (step by step)
1. **Welcome page** (`/`): reads what Penka does, then signs in or creates a department.
2. **HOD sign-up** (`/inscription`), three steps: account (name, e-mail, password) → department (school, town, subject, school year) → invite teachers (optional). The national fiches of the subject are loaded automatically.
3. **Teacher invitation** (`/invitation/<code>`): the teacher sees which department invites them, sets their name and password, and lands in their space.
4. **Sign in** (`/connexion`). Someone in several departments picks one (`/departements`) and can switch at any time from the sidebar.
5. **Teacher** (`/enseignant/...`): light dashboard, tick lessons done against the national fiche, enter class counts per séquence, see their own statistics.
6. **HOD** (`/hod/...`): light department dashboard, "Analyses et statistiques", Rapport du CE ("Rédigé par le système", editable, printable), Gestion (teachers and invitations, classes, séquences open or closed). An HOD can also use the teacher pages for the classes they teach.

## What is shown (screens, in French)

| Route | Who | Screen |
|---|---|---|
| `/` | everyone | Accueil |
| `/connexion` | everyone | Connexion |
| `/inscription` | new HOD | Créer mon département (3 étapes) |
| `/invitation/[code]` | invited teacher | Rejoindre le département |
| `/departements` | signed in | Choisir un département |
| `/enseignant` | teacher, HOD | Tableau de bord |
| `/enseignant/progression` | teacher, HOD | Progression (fiche nationale, leçons cochées) |
| `/enseignant/sequences` | teacher, HOD | Résultats des séquences (saisie des effectifs) |
| `/enseignant/statistiques` | teacher, HOD | Mes statistiques |
| `/hod` | HOD | Tableau de bord du département |
| `/hod/analyses` | HOD | Analyses et statistiques |
| `/hod/rapport` | HOD | Rapport du Conseil d'Enseignement |
| `/hod/gestion` | HOD | Gestion: enseignants, classes, séquences |

A teacher who opens a `/hod` page is sent to `/enseignant`. Hiding the page is not the protection: the mock API (and later the server) refuses HOD actions from a teacher.

## What is stored
Nothing new: the app follows `architecture/data-model.md`. Results are **class counts only** (évalués G/F, ≥ 10 G/F, optional average). No student names, no individual marks. Every call names the department, and the mock API checks that the person belongs to it with the right role, like the server will (decision 0005).

For now the data lives in memory in the browser tab (mock API). The sign-in is remembered in browser storage.

## Works offline? How?
Not yet. Offline and sync are **deferred to near the end** (owner, 2026-12-01). The screens already read and write only through hooks, so the local SQLite store and `sync/` can be added under the hooks later without changing screens.

## Out of scope
- Real server, real e-mails and real sign-in (comes with the backend).
- Offline storage and sync.
- PDF export of the report: the report can be printed from the browser for now.

## Open questions
- Who may register as HOD: open sign-up or approval (still open, decision 0005). The sign-up screen is open for now.
