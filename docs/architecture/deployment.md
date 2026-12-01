# Deployment

**Status:** packaging decided (decision 0004). **Hosting: to decide when the backend is ready.**

## What we deploy
```mermaid
flowchart LR
    subgraph Ours["Our two Docker images"]
        App["penka-app<br/>Caddy + PWA files"]
        API["penka-api<br/>Rust API"]
    end
    subgraph Supa["Supabase (hosted)"]
        DB[("PostgreSQL")]
        Auth["Auth"]
        Files["Storage"]
    end
    User["Teacher / HOD<br/>browser or installed PWA"] -->|loads the app| App
    User -->|API calls, sync| API
    User -->|sign in| Auth
    API --> DB
    API --> Files
```

## How a change reaches users (planned)
1. A pull request to `develop`, then from `develop` to `main`, runs all checks (see [ci-cd.md](ci-cd.md)).
2. The merge into `main` creates a release `vX.Y.Z` and pushes both images to GitHub's image registry (ghcr.io).
3. The server pulls the new images and restarts them (to set up once hosting is chosen). Users get the new app on their next open.

## Local and test runs
- `docker compose up` starts both images on any computer.
- A test copy (staging) uses the same images with test settings, so we test exactly what we ship.

## Choosing where to host (later)
Criteria agreed with the owner: **optimised, efficient, low cost, fast** (fast for users in Cameroon, and quick to deploy).

Options to compare when the time comes:

| Option | What it is | Rough cost | Notes |
|---|---|---|---|
| One small VPS + Docker Compose | Rent one server, run both images on it | about $5–10 / month | Cheapest, full control; we maintain the server |
| Container platform (e.g. Fly.io, Render, Railway) | We give them images, they run them | a few dollars and up per image | No server admin; free plans usually sleep |
| School / local server | Run the images on a machine in Cameroon | hardware + power | Closest to users; needs reliable power and internet |

Things to measure before choosing: response time from Douala, monthly cost, how often the server needs attention, and how close it is to the Supabase region.

## Settings and secrets
- Each image reads its settings from environment variables (see `.env.example`).
- Secrets (Supabase service key, database URL) live in the host's secret settings or a `.env` on the server, never in git or in the app image.
