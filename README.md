# Penka

Penka is a facilitator tool for heads of department (HOD) and their teachers, in any Cameroonian secondary school and any subject. Each HOD registers, creates their department and invites their teachers; departments never see each other.
Teachers record their progress through the national *fiches de progression* and enter **class counts** after each séquence.
The system computes success rates (girls / boys) and prepares the *Rapport du Conseil d'Enseignement*.

The interface is in French. It must work offline.

## What is in this repository

| Folder | What it holds | Status |
|---|---|---|
| `app/` | The application: Expo + React Native + TypeScript. Shipped as an installable web app (PWA) for phones and computers; native Android later if needed. | Empty, planned |
| `backend/` | The server: Rust (Axum + SQLx + PostgreSQL). | Empty, planned |
| `docs/` | Everything we decided: product, design rules, architecture, roadmap. **Start here.** | Started |
| `prototype/` | The clickable demo with fake data. Reference only, never extended. | Frozen |
| `reference/` | Official documents (programmes, fiches, CE report). Not stored on GitHub. | Local only |
| `scripts/` | Helper scripts. | Empty |

## Where to start reading

1. `docs/README.md` – the index of all documents.
2. [`docs/progress.md`](docs/progress.md) – where the project is: what is done, what comes next, and a dated log of every update.
3. `AGENTS.md` – the rules every contributor (human or AI helper) follows.

## Running things

There is no application code yet. When there is, each folder's `README.md` will say how to run it.
