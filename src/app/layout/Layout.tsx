import { getAccountId, getAccountThunk } from '@entities/user';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { Header } from '@widgets/header';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
  const accountId = useAppSelector(getAccountId);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!accountId) {
      dispatch(getAccountThunk());
    }
  }, [accountId, dispatch]);
  return (
    <>
      <Header />
      <main className={'flex flex-col items-center flex-1 p-4 sm:p-6'}>
        <Outlet />
      </main>
    </>
  );
};
