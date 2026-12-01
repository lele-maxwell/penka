# Backend architecture (`backend/`)

**Status:** draft for review with the owner.

## Role of the backend
The Rust API is the only door to the data. The app never writes to the database directly. The API:
1. checks who the user is (Supabase login token),
2. checks they belong to the department and have the right role,
3. checks the data is valid,
4. saves it, and computes rates, coverage and reports.

## Technology

| Need | Choice |
|---|---|
| Web framework | Axum |
| Database access | SQLx (SQL checked at compile time) against Supabase PostgreSQL |
| Login check | Verify the Supabase token with Supabase's public keys |
| Validation | `validator` crate + our own rules |
| Logs | `tracing` |
| Packaging | Docker image `penka-api` (decision 0004) |

## Layers (never skip one)
```mermaid
flowchart LR
    R["routes/<br/>URL → handler"] --> H["handlers/<br/>check input"]
    H --> S["services/<br/>school logic"]
    S --> Repo["repositories/<br/>SQL only"]
    Repo --> DB[("PostgreSQL")]
    A["auth/<br/>token + membership"] -.-> H
```

## How every request is protected
1. **Token:** `auth/` reads the `Authorization` header and verifies the Supabase token. No token → 401.
2. **Membership:** for any URL with a department, `auth/` loads the user's membership. Not a member → 404 (we don't reveal the department exists).
3. **Role:** HOD-only actions (invite, close a séquence, report) check the role → 403 otherwise.
4. **Every SQL query** includes `department_id`. Supabase Row Level Security is a second barrier.

## API (first version, draft)
All under `/api/v1`.

| Method | Path | Who | Purpose |
|---|---|---|---|
| GET | `/me` | anyone signed in | Profile and list of departments with role |
| POST | `/departments` | anyone signed in (rule for HODs: to decide) | Create a department; creator becomes HOD |
| GET | `/departments/{id}` | member | Department details |
| POST | `/departments/{id}/invitations` | HOD | Invite a teacher (email or link) |
| POST | `/invitations/{token}/accept` | invited person | Join the department |
| DELETE | `/departments/{id}/members/{user}` | HOD | Remove a teacher |
| GET/POST/PATCH | `/departments/{id}/classes` | HOD (teachers read) | Manage classes |
| GET | `/subjects/{id}/lessons?level=` | member | National fiches (read-only) |
| POST | `/departments/{id}/sequences/{n}/close` and `/reopen` | HOD | Close or reopen a séquence |
| GET | `/departments/{id}/stats` | member (teacher: own classes) | Rates and coverage |
| POST | `/departments/{id}/reports` | HOD | Generate the CE report ("Rédigé par le système") |
| POST | `/sync/push` | signed in | Send outbox changes (see offline-sync.md) |
| GET | `/sync/pull?since=N` | signed in | Get changes in the user's departments |
| GET | `/health` | anyone | For the host to check the API is alive |

## Errors
One error type for the whole API. Messages to users are short and in French; details go to the logs only, never to the user.

## Open points
- Report generation: format (PDF and/or Word) and how the text is produced.
- Rule for who may create a department (decision on HOD registration).
