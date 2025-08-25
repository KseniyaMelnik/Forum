import { addNewComment } from '@entities/comment';
import { getAccount, getAccountId } from '@entities/user';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { Button, Textarea } from '@shared/ui';
import { useForm } from 'react-hook-form';

import type { CommentFormValues } from './../model';
import { commentSchema } from './../model';

export const AddCommentForm = ({ postId }: { postId?: number }) => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(getAccount);
  const accountId = useAppSelector(getAccountId);
  const isUserAuthorized = !!accountId;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormValues>({
    resolver: zodResolver(commentSchema),
  });

  const onSubmit = (data: CommentFormValues) => {
    if (!postId || !currentUser) return;

    dispatch(
      addNewComment({
        postId,
        likes: 0,
        body: data.body,
        id: Date.now(),
        user: {
          id: currentUser.id,
          username: currentUser.username,
          fullName: `${currentUser.firstName} ${currentUser.lastName}`,
        },
      }),
    );
    reset();
  };

  return (
    <div className="mt-4">
      <h3 className="font-semibold mb-2">Add a comment</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Textarea
          {...register('body')}
          placeholder="Your comment"
          rows={3}
          className={`mb-2 ${errors.body ? 'border-red-500 focus:ring-red-500' : ''}`}
        />
        {errors.body && <p className="text-red-500 text-sm mb-2">{errors.body.message}</p>}
        <Button
          type="submit"
          disabled={!isUserAuthorized}
          tooltip={!isUserAuthorized ? 'Sign in to add comment' : undefined}
          className={`mt-2 ${!isUserAuthorized ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          Send
        </Button>
      </form>
    </div>
  );
};
