// Who is signed in. Wraps the whole app (src/app/_layout.tsx).
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { api, tokenStore, type Session, type User } from '@/api';
import { queryBus } from '@/hooks/queryBus';

type Status = 'loading' | 'signedOut' | 'signedIn';

type SessionValue = {
  status: Status;
  user: User | null;
  /** Call after any API call that returns a session (sign in, sign-up, invitation). */
  adopt: (session: Session) => void;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<Status>(tokenStore.get() ? 'loading' : 'signedOut');

  useEffect(() => {
    if (!tokenStore.get()) return;
    api.auth
      .me()
      .then((u) => {
        setUser(u);
        setStatus('signedIn');
      })
      .catch(() => {
        tokenStore.set(null);
        setStatus('signedOut');
      });
  }, []);

  const adopt = useCallback((session: Session) => {
    queryBus.clear();
    setUser(session.user);
    setStatus('signedIn');
  }, []);

  const signOut = useCallback(async () => {
    await api.auth.signOut();
    queryBus.clear();
    setUser(null);
    setStatus('signedOut');
  }, []);

  const value = useMemo(() => ({ status, user, adopt, signOut }), [status, user, adopt, signOut]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside <SessionProvider>');
  return ctx;
}
