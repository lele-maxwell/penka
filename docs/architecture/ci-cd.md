# Checks, CI and CD

Every pull request runs automatic checks on GitHub. A pull request can merge only when all of them are green.

## Safety (`.github/workflows/safety.yml`)

The repository is public, so this runs first and on everything.

| Check | What it blocks |
|---|---|
| Files and commits (`scripts/check-repo.sh`) | Files from `prototype/` or `reference/`, PDFs and Office documents, `.env` and key files, files over 1 MB. Commits whose author is not the project owner's identity, AI attribution lines, subjects that are not Conventional Commits. |
| Secret scan (gitleaks) | Passwords, API keys and tokens anywhere in the history. |

Run the file and commit check on your computer before pushing:

```sh
./scripts/check-repo.sh origin/main
```

## Docs (`.github/workflows/docs.yml`)

Runs when a Markdown file changes: Markdown lint (`.markdownlint-cli2.yaml`) and a check that links between repository files are not broken.

## Updates

Dependabot (`.github/dependabot.yml`) opens a pull request each week when a GitHub Action we use has a new version. npm and cargo updates are added when `app/` and `backend/` get their package files.

## Next

- CI for `app/` (type check, lint, tests, web build) and `backend/` (fmt, clippy, tests, dependency audit).
- Docker images built and scanned on every pull request, published to GitHub's image store (ghcr.io) on every merge to `main`.
- Deploy step, once hosting is chosen (see [deployment.md](deployment.md)).
