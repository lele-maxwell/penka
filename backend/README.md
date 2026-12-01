# backend/ – the Penka server

Rust: Axum (web framework) and SQLx (database access). Database, login and file storage are hosted Supabase (see docs/architecture/decisions/0002-supabase.md). Runs in Docker on a small server.
For now `backend/` holds a starter that answers `GET /health` with `{"status":"ok","version":"..."}`, so the checks and the Docker image have something to run.

## Commands

```sh
cargo run             # start on http://localhost:3000 (PORT to change it)
cargo fmt             # format
cargo clippy --all-targets -- -D warnings
cargo test
```

Rust version: see `rust-toolchain.toml`. Dependency rules for the security check: `deny.toml`.

## Planned folders

```text
backend/
├── src/
│   ├── main.rs        starts the server
│   ├── config.rs      reads settings from environment variables
│   ├── error.rs       one error type for the whole server
│   ├── routes/        which URL goes to which handler
│   ├── handlers/      thin: check input, call a service, return a response
│   ├── services/      the real work (rates, coverage, report text)
│   ├── repositories/  all SQL lives here, nowhere else
│   ├── models/        data shapes (database rows, requests, responses)
│   └── auth/          checks the Supabase login token, loads the user's role
├── migrations/        numbered SQL files that build the database
└── tests/
```

## Rules for this folder

- Order of layers: route → handler → service → repository → database. Never skip one.
- Functions that can fail return a `Result`. No `unwrap()` outside tests.
- Error messages sent to users never show internal details.
- Settings come from environment variables only (see `.env.example`).
- Sync endpoints must accept the same change twice without creating duplicates.
- Before "done": `cargo fmt`, `cargo clippy` and `cargo test` pass.
