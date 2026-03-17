import { useEffect, useMemo, useState, type ReactNode } from 'react';

import { AuthContext, type AuthContextValue, type AuthState } from './authContext';
import { readAuthState, writeAuthState } from './authStorage';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => readAuthState());

  useEffect(() => {
    writeAuthState(state);
  }, [state]);

  const value = useMemo<AuthContextValue>(() => {
    return {
      ...state,
      login: () => setState({ isAuthenticated: true }),
      logout: () => setState({ isAuthenticated: false }),
    };
  }, [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
