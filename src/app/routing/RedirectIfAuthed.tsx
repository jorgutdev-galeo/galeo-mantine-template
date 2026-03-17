import { Navigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../shared/auth/useAuth';

export function RedirectIfAuthed({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [params] = useSearchParams();

  if (isAuthenticated) {
    const next = params.get('next');
    return <Navigate to={next ? decodeURIComponent(next) : '/'} replace />;
  }

  return children;
}
