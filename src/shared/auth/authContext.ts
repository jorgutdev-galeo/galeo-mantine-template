import { createContext } from 'react';

export type AuthState = {
  isAuthenticated: boolean;
};

export type AuthContextValue = AuthState & {
  login: () => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

