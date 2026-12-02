# features/auth

Sign in (`/connexion`), HOD sign-up in three steps (`/inscription`) and invitation acceptance (`/invitation/<code>`).

- `SessionProvider` knows who is signed in; `useSession()` reads it.
- `hooks/useAuthActions.ts` wraps the API calls with loading and error state.
- Form rules come from `src/domain/forms.ts` (the server checks them again).
