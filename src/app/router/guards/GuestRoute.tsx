import { isAuthenticated } from '@shared/lib/auth';
import { Navigate, Outlet } from 'react-router-dom';

export function GuestRoute() {
  if (isAuthenticated()) {
    return <Navigate to="/profile" replace />;
  }
  return <Outlet />;
}
