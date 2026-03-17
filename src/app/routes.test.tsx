import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { AppRoutes } from './routes';
import { AuthProvider } from '../shared/auth/auth';
import { TestProviders } from '../test/TestProviders';

describe('routing', () => {
  it('renders login page at /login', async () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <TestProviders>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </TestProviders>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /welcome back/i }),
    ).toBeInTheDocument();
  });
});
