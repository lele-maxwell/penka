# app/src/api/

The only door to data. Screens never import from here: feature hooks do.

| File          | Role                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------ |
| `types.ts`    | Shapes of the data (follow `docs/architecture/data-model.md`, never student names)         |
| `contract.ts` | `PenkaApi`: every call the app can make. Each department call takes the department id      |
| `client.ts`   | The `api` object used by hooks: the mock today, the HTTP client later                      |
| `errors.ts`   | `ApiError` with a French message that can be shown as is                                   |
| `token.ts`    | Keeps the sign-in token                                                                    |
| `mock/`       | Fake server in memory with demo data. Checks membership and role like the real server will |
| `http/`       | Real client, written with the backend                                                      |

## Demo accounts (mock only)

Password for all: `penka2026`.

| E-mail                  | Who                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `hod@penka.demo`        | Chef de département in one school, teacher in another (shows the department switcher) |
| `enseignant@penka.demo` | Teacher                                                                               |

Invitation link to try: `/invitation/DEMO-KAMGA`.
All names and numbers in the demo data are invented.
