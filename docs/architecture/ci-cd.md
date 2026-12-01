# Branches, checks, CI and CD

## How a change reaches users

```mermaid
flowchart LR
  F[feat/... branch] -->|pull request, all CI green| D[develop]
  D -->|pull request, all CI green| M[main]
  M -->|publish.yml| R[Release vX.Y.Z + images on ghcr.io]
```

- Work happens on a short branch (`feat/...`, `fix/...`, `docs/...`, `chore/...`) cut from `develop`.
- Every pull request to `develop` or `main` runs all the CI checks. It merges only when they are green.
- Nobody pushes directly to `main`. `main` only receives `develop` through a pull request.
- Each merge into `main` creates a new release and publishes the Docker images. Nothing is pushed to the registry before that.

## Workflow files

| File | When | What it does |
|---|---|---|
| `ci-security.yml` | Pull requests | Files and commits (`scripts/check-repo.sh`), secret scan (gitleaks). npm audit (frontend libraries), cargo-deny (backend crates: advisories, licences, sources). Every night at 03:00 (Cameroon) it also scans the published `latest` images; results go to the Security tab. |
| `ci-docs.yml` | Pull requests touching Markdown | Markdown lint (`.markdownlint-cli2.yaml`), links between repository files. |
| `ci-frontend.yml` | Pull requests touching `app/` | Lint (ESLint, Prettier), TypeScript, unit tests (Jest), then the PWA build. |
| `ci-backend.yml` | Pull requests touching `backend/` | Format, Clippy, tests, then the release build. |
| `ci-docker.yml` | Pull requests touching `app/` or `backend/` | Builds both images, starts each one and checks it answers, scans them with Trivy. Never pushes. |
| `publish.yml` | Merge into `main` | Builds and scans both images first; then next version from the commit titles, git tag and GitHub Release; then pushes both images to ghcr.io with an SBOM and signed provenance. |

## The files and commits check

`scripts/check-repo.sh` blocks files from `prototype/` or `reference/`, PDFs and Office documents, `.env` and key files, files over 1 MB, commits whose author is not the project owner's identity, AI attribution lines, and commit titles that are not Conventional Commits. Run it before pushing:

```sh
./scripts/check-repo.sh origin/develop
```

## Versions

Commit titles decide the next version (Semantic Versioning):

| Commits since the last release | Example |
|---|---|
| only `fix:`, `chore:`, `docs:` ... | 0.1.0 → 0.1.1 |
| at least one `feat:` | 0.1.0 → 0.2.0 |
| `feat!:` or `BREAKING CHANGE` | 0.2.0 → 1.0.0 |

Images on ghcr.io (`penka-app`, `penka-api`) get the tags `X.Y.Z`, `X.Y`, `latest` and `sha-<commit>`. The app and the API of one release always share the same version.

## Images

| Image | Built from | Inside | Port |
|---|---|---|---|
| `ghcr.io/lele-maxwell/penka-app` | `app/Dockerfile` | Caddy (`app/Caddyfile`) serving the PWA files, non-root user | 8080 |
| `ghcr.io/lele-maxwell/penka-api` | `backend/Dockerfile` | The Rust server as one static binary in a distroless static image (no shell, no OpenSSL), non-root user | 3000 |

Base images are pinned to exact versions in the Dockerfiles. Vulnerabilities we checked and accept go in `.trivyignore`, one per line, with a reason and a review date.

Run both on your computer with `docker compose up --build` (see `docker-compose.yml`).

## Updates

Dependabot (`.github/dependabot.yml`) opens weekly update pull requests against `develop`. It covers GitHub Actions, npm (`app/`), cargo (`backend/`) and the Docker base images of both Dockerfiles. Updates are grouped, so a normal week brings only a few pull requests.

Some versions are pinned in more than one place, so Dependabot leaves them alone and we move them by hand in one pull request:

| Tool | Where it is pinned |
| --- | --- |
| Node (major) | `app/.nvmrc` (CI and your computer), `app/Dockerfile` |
| Rust | `backend/rust-toolchain.toml` (CI and your computer), `backend/Dockerfile` |
| TypeScript, ESLint, Jest (major) | `app/package.json`; wait until the Expo SDK supports the new major |

## Next

- Deploy step, once hosting is chosen (see [deployment.md](deployment.md)).
