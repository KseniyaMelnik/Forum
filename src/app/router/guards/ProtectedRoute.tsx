import { isAuthenticated } from '@shared/lib/auth';
import { Navigate, Outlet } from 'react-router-dom';

export function ProtectedRoute() {
  if (!isAuthenticated()) {
    return <Navigate to="/sign-in" replace />;
  }
  return <Outlet />;
}
