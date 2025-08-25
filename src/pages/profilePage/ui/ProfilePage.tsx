import { EditAccountForm } from '@features/editAccount';
import { Button, Card } from '@shared/ui';
import { Navigate, NavLink } from 'react-router-dom';

import { useProfilePage } from './../model';

export const ProfilePage = () => {
  const { hasToken, user, setEditMode, editMode, handleLogout, onSubmit } = useProfilePage();

  if (!hasToken) return <Navigate to="/sign-in" replace />;
  if (!user)
    return (
      <Card className="max-w-xl bg-gray-900">
        <div className="text-center text-gray-300">No user data</div>
      </Card>
    );

  return (
    <Card className="max-w-xl bg-gray-900 space-y-6">
      <div className="flex flex-col items-center text-center gap-3">
        <div className="relative">
          <img
            src={user.image}
            alt={user.firstName}
            className="rounded-full w-20 h-20 object-cover ring-2 ring-indigo-500"
          />
        </div>
        <div className="text-2xl font-semibold text-gray-100">
          {`${user.firstName} ${user.lastName}`}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm px-2 py-0.5 rounded-full bg-gray-800 border border-gray-700 text-gray-300">
            {user.role}
          </span>
          {user.role === 'admin' && (
            <NavLink
              to={'/edit-users'}
              className="text-sm text-indigo-400 hover:text-indigo-300 underline"
            >
              Edit users
            </NavLink>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs uppercase tracking-wide text-gray-400">Account</div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/40 divide-y divide-gray-800">
          <div className="flex justify-between p-3 text-sm text-gray-400">
            <span>ID</span>
            <span className="font-medium text-gray-200">{user.id}</span>
          </div>
          <div className="flex justify-between p-3 text-sm text-gray-400">
            <span>Email</span>
            <span className="font-medium text-gray-200">{user.email}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs uppercase tracking-wide text-gray-400">Contacts</div>
        {editMode ? (
          <EditAccountForm
            defaultValues={user}
            onSubmit={onSubmit}
            onCancel={() => setEditMode(false)}
          />
        ) : (
          <div className="rounded-xl border border-gray-800 bg-gray-900/40 divide-y divide-gray-800">
            <div className="flex justify-between p-3 text-sm text-gray-400">
              <span>Phone</span>
              <span className="font-medium text-gray-200">{user.phone}</span>
            </div>
            <div className="flex justify-between p-3 text-sm text-gray-400">
              <span>Country</span>
              <span className="font-medium text-gray-200">{user.address.country}</span>
            </div>
            <div className="flex justify-between p-3 text-sm text-gray-400">
              <span>City</span>
              <span className="font-medium text-gray-200">{user.address.city}</span>
            </div>
          </div>
        )}
      </div>

      {!editMode && (
        <div className="flex flex-col sm:flex-row justify-between gap-2">
          <Button variant="secondary" onClick={() => setEditMode(true)}>
            Edit Profile
          </Button>
          <Button variant="secondary" onClick={handleLogout}>
            Log out
          </Button>
        </div>
      )}
    </Card>
  );
};
