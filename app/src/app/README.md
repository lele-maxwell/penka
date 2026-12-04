# app/src/app/

Routes (Expo Router): **one file = one web address**. For example `enseignant/progression.tsx` is `/enseignant/progression`.

Files here stay tiny: they only pick the screen from `src/features/` (and, in `_layout.tsx` files, the guards and frame).
Folders in brackets, like `(espace)`, group screens without changing the address.

| File                       | Address              | Screen                                                            |
| -------------------------- | -------------------- | ----------------------------------------------------------------- |
| `index.tsx`                | `/`                  | Welcome page                                                      |
| `+not-found.tsx`           | any unknown address  | "Page introuvable"                                                |
| `connexion.tsx`            | `/connexion`         | Sign in                                                           |
| `inscription.tsx`          | `/inscription`       | HOD sign-up (3 steps)                                             |
| `invitation/[code].tsx`    | `/invitation/<code>` | A teacher accepts an invitation                                   |
| `departements.tsx`         | `/departements`      | Pick or create a department                                       |
| `(espace)/_layout.tsx`     | –                    | Signed-in space: checks sign-in and department, shows the sidebar |
| `(espace)/enseignant/*`    | `/enseignant/...`    | Teacher pages (HODs can open them too)                            |
| `(espace)/hod/_layout.tsx` | –                    | Sends teachers back to `/enseignant`                              |
| `(espace)/hod/*`           | `/hod/...`           | HOD pages                                                         |
