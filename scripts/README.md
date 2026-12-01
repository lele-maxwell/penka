# scripts/

Small helper scripts (start the database, load test data, back up).

- `check-repo.sh`: safety checks for the public repository (forbidden files, commit rules). Runs in CI; run it yourself with `./scripts/check-repo.sh origin/develop`.
Each script starts with a comment explaining what it does and how to run it.
