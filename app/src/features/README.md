# app/src/features/

One folder per feature. A feature holds its screens, the pieces of interface only it uses, and its data hooks.

```text
features/<name>/
├── <Name>Screen.tsx   a whole screen, used by a route file in src/app/
├── components/        pieces only this feature uses
└── hooks/             data access for this feature (they call src/api/, never the screen)
```

| Feature        | What it does                                                           |
| -------------- | ---------------------------------------------------------------------- |
| `landing/`     | Welcome page and "page introuvable"                                    |
| `auth/`        | Sign in, HOD sign-up, invitation, who is signed in (`SessionProvider`) |
| `departments/` | The person's departments, the active one, the switcher                 |
| `shell/`       | The signed-in frame: guards, menu per role                             |
