# app/src/app/

Routes (Expo Router): **one file = one web address**. For example `enseignant/progression.tsx` is `/enseignant/progression`.

Files here stay tiny: they only pick the screen from `src/features/` (and, in `_layout.tsx` files, the guards and frame).
Folders in brackets, like `(espace)`, group screens without changing the address.

| File             | Address             | Screen             |
| ---------------- | ------------------- | ------------------ |
| `index.tsx`      | `/`                 | Welcome page       |
| `+not-found.tsx` | any unknown address | "Page introuvable" |
