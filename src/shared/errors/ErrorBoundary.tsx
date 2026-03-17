import { Component, type ReactNode } from 'react';

type Props = {
  fallback: (error: unknown) => ReactNode;
  children: ReactNode;
};

type State = {
  error: unknown | null;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  override componentDidCatch(error: unknown) {
    // Intentionally minimal: apps can plug Sentry/etc here.
    console.error(error);
  }

  override render() {
    if (this.state.error) return this.props.fallback(this.state.error);
    return this.props.children;
  }
}
