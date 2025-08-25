import type { IUser } from '@entities/user';
import { editAccount, getAccountThunk, getFullAccountData, logoutThunk } from '@entities/user';
import type { EditAccountFormValues } from '@features/editAccount';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { useEffect, useState } from 'react';

export const useProfilePage = () => {
  const [hasToken, setHasToken] = useState<boolean>(true);
  const [editMode, setEditMode] = useState(false);

  const user = useAppSelector(getFullAccountData);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      setHasToken(true);
      dispatch(getAccountThunk());
    } else {
      setHasToken(false);
    }
  }, [dispatch]);

  const removeTokens = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setHasToken(false);
  };

  function handleLogout() {
    dispatch(logoutThunk(removeTokens));
  }

  const onSubmit = (data: EditAccountFormValues) => {
    if (user) {
      dispatch(editAccount({ ...user, ...data } as IUser));
      setEditMode(false);
    }
  };

  return { hasToken, editMode, setEditMode, user, handleLogout, onSubmit };
};
