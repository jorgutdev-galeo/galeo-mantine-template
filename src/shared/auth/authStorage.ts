type AuthState = {
  isAuthenticated: boolean;
};

const STORAGE_KEY = 'template.auth';

export function readAuthState(): AuthState {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === '1') return { isAuthenticated: true };
  return { isAuthenticated: false };
}

export function writeAuthState(state: AuthState) {
  localStorage.setItem(STORAGE_KEY, state.isAuthenticated ? '1' : '0');
}

