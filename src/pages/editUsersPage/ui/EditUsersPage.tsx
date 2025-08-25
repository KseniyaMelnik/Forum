import type { IUser } from '@entities/user';
import { editUser, selectUsers } from '@entities/user';
import { EditAccountForm } from '@features/editAccount';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { Button } from '@shared/ui';
import { useState } from 'react';

export const EditUsersPage = () => {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);

  const handleEditClick = (user: IUser) => {
    setEditingUserId(user.id);
  };

  const handleSave = (user: IUser) => {
    if (editingUserId) {
      dispatch(editUser(user));
      setEditingUserId(null);
    }
  };

  return (
    <div className="space-y-6 w-full max-w-3xl">
      <h2 className="text-2xl font-bold text-gray-100 text-center">Manage Users</h2>

      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex flex-col gap-3 bg-gray-800 p-4 rounded-2xl border border-gray-700"
          >
            {editingUserId === user.id ? (
              <EditAccountForm
                defaultValues={{
                  firstName: user.firstName,
                  lastName: user.lastName,
                  email: user.email,
                  phone: user.phone,
                  address: { ...user.address },
                }}
                onSubmit={(data) =>
                  handleSave({ ...user, ...data, address: { ...user.address, ...data.address } })
                }
                onCancel={() => setEditingUserId(null)}
              />
            ) : (
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <p className="text-gray-200 font-medium">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-sm text-gray-400">{user.email}</p>
                  <p className="text-sm text-gray-400">{user.phone}</p>
                  <p className="text-sm text-gray-400">
                    {user.address.city}, {user.address.country}
                  </p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => handleEditClick(user)}
                  className="mt-2 md:mt-0"
                >
                  Edit
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
