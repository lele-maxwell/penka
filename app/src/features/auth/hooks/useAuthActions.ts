// Sign in, HOD sign-up and invitation acceptance, with loading and error state for the forms.
import { useCallback, useState } from 'react';

import { api, errorMessage, type HodSignUp, type Session } from '@/api';
import { useQuery } from '@/hooks/useQuery';

import { useSession } from '../SessionProvider';

function useAction<A extends unknown[]>(fn: (...args: A) => Promise<Session>) {
  const { adopt } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = useCallback(
    async (...args: A) => {
      setBusy(true);
      setError(null);
      try {
        const session = await fn(...args);
        adopt(session);
        return true;
      } catch (e) {
        setError(errorMessage(e));
        return false;
      } finally {
        setBusy(false);
      }
    },
    [fn, adopt],
  );
  return { run, busy, error, setError };
}

export const useSignIn = () => useAction(api.auth.signIn);

const signUp = async (input: HodSignUp) => (await api.auth.signUpHod(input)).session;
export const useHodSignUp = () => useAction(signUp);

export const useAcceptInvitation = () => useAction(api.auth.acceptInvitation);

export const useInvitation = (code: string) =>
  useQuery(`invitation:${code}`, () => api.auth.getInvitation(code));

export const useSubjects = () => useQuery('subjects', () => api.subjects.list());
