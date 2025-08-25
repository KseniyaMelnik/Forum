import { clearPosts } from '@entities/post';
import { getAccountThunk } from '@entities/user';
import { FilterPostList } from '@features/filterPostList';
import { useAppDispatch } from '@shared/lib/hooks';
import { useEffect } from 'react';

export const HomePage = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAccountThunk());

    return () => {
      dispatch(clearPosts());
    };
  }, [dispatch]);

  return (
    <div className="max-w-3xl w-full mx-auto">
      <FilterPostList />
    </div>
  );
};
