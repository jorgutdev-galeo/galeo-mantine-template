import { AuthProvider } from './shared/auth/auth';
import { AppRoutes } from './app/routes';
import { ErrorBoundary } from './shared/errors/ErrorBoundary';
import { ErrorPage } from './pages/error/ErrorPage';

export default function App() {
  return (
    <ErrorBoundary fallback={(error) => <ErrorPage error={error} />}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ErrorBoundary>
  );
}
