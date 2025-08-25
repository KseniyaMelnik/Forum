import type { IPost } from '@entities/post/model';
import { createPostThunk } from '@entities/post/model';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { postSchema } from './schema';
import type { PostFormData } from './types';

const parseTags = (value: string) =>
  value
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

export const useCreatePostForm = () => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.user.account);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    mode: 'all',
  });

  const onSubmit = (data: PostFormData) => {
    if (!currentUser) return;

    const newPost: IPost = {
      id: Date.now(),
      userId: currentUser.id,
      title: data.title,
      body: data.body,
      reactions: { dislikes: 0, likes: 0 },
      tags: parseTags(data.tags || ''),
      views: 0,
    };

    dispatch(createPostThunk({ post: newPost }));
    reset();
    navigate('/');
  };
  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
  };
};
