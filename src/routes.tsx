import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router';
import { Profile } from './page/Profile';
import { Login } from './page/Login';
import { Navigate } from 'react-router';
import { AuthRequiredRoute } from './route/AuthRequiredRoute';
import { DashboardLayout } from './layout/DashboardLayout';
import { Main } from './page/Main';
import { Settings } from './page/Settings';
import { statsDataLoader } from './api/stats';
import { Stats } from './page/Stats';
import { Logout } from './page/Logout';

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<DashboardLayout />}>
      {/* Public routes */}
      <Route index element={<Main />} />
      <Route path="login" element={<Login />} />

      {/* Protected routes */}
      <Route element={<AuthRequiredRoute />}>
        <Route
          path="profile"
          element={<Profile />}
        />
        <Route path="settings" element={<Settings />} />
        <Route
          path="stats"
          element={<Stats />}
          loader={statsDataLoader}
        />
        <Route path="logout" element={<Logout />} />
      </Route>

      {/* Optional: redirect from root to dashboard */}
      <Route index element={<Navigate to="/dashboard" replace />} />
    </Route>
  )
);