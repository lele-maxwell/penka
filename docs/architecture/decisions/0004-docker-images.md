# 0004 – Frontend and backend as Docker images

**Status:** accepted (where to host them: decided later, see `../deployment.md`)
**Date:** 2026-12-01

## Decision
Penka is packaged as **two Docker images**:

| Image | What is inside | What it does |
|---|---|---|
| `penka-app` | Caddy (small web server) + the PWA files built by Expo | Serves the app's files over HTTPS, with the PWA headers |
| `penka-api` | The compiled Rust program (Axum + SQLx) | The API: school logic, sync, reports |

Supabase (database, login, files) stays **hosted by Supabase**. It is not in a container of ours.

The app still **runs in the user's browser or phone**. Its container only hands out the files.

## Why
- Same way to run Penka everywhere: a laptop, a rented server, or the school's own server.
- Moving to another host later needs no code change.
- One `docker-compose.yml` starts everything for development and testing.

## Consequences
- We handle HTTPS, caching and the PWA headers (COOP/COEP) in the `penka-app` image (Caddy does most of it).
- Hosting is chosen later with the criteria in `../deployment.md`: **optimised, efficient, low cost, fast**.
- Not planned: Kubernetes or many containers. We have two small images.
