import { getFullAccountData } from '@entities/user/model';
import { useAppSelector } from '@shared/lib/hooks';
import { Navigate, Outlet } from 'react-router-dom';

export function AdminRoute() {
  const user = useAppSelector(getFullAccountData);
  const isAdmin = user?.role === 'admin';

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
