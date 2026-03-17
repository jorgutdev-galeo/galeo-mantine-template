import { Navigate, Route, Routes } from 'react-router-dom';

import { LoginPage } from '../pages/login/LoginPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { ButtonsShowcasePage } from '../pages/buttons/ButtonsShowcasePage';
import { CardsShowcasePage } from '../pages/cards/CardsShowcasePage';
import { FeedbackShowcasePage } from '../pages/feedback/FeedbackShowcasePage';
import { FormsExamplesPage } from '../pages/forms/FormsExamplesPage';
import { MenuShowcasePage } from '../pages/menu/MenuShowcasePage';
import { ModalsExamplesPage } from '../pages/modals/ModalsExamplesPage';
import { TransitionsShowcasePage } from '../pages/transitions/TransitionsShowcasePage';
import { NotFoundPage } from '../pages/not-found/NotFoundPage';
import { RequireAuth } from './routing/RequireAuth.tsx';
import { RedirectIfAuthed } from './routing/RedirectIfAuthed.tsx';
import { DashboardLayout } from './shell/DashboardLayout.tsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <RedirectIfAuthed>
            <LoginPage />
          </RedirectIfAuthed>
        }
      />

      <Route
        path="/"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="buttons" element={<ButtonsShowcasePage />} />
        <Route path="cards" element={<CardsShowcasePage />} />
        <Route path="feedback" element={<FeedbackShowcasePage />} />
        <Route path="forms" element={<FormsExamplesPage />} />
        <Route path="menu" element={<MenuShowcasePage />} />
        <Route path="modals" element={<ModalsExamplesPage />} />
        <Route path="transitions" element={<TransitionsShowcasePage />} />
        <Route path="settings" element={<DashboardPage />} />
      </Route>

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
