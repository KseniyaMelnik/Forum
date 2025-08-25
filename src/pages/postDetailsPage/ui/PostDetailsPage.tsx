import { clearComments, CommentCard, getCommentsByCurrentPostThunk } from '@entities/comment';
import {
  clearCurrentPost,
  deletePostThunk,
  getCurrentPostThunk,
  selectCurrentPost,
  selectIsCurrentPostLoading,
} from '@entities/post';
import { AddCommentForm } from '@features/addComment';
import { PostDetailsSkeleton } from '@pages/postDetailsPage/ui';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { Button, Card } from '@shared/ui';
import { useEffect } from 'react';
import { FaEye, FaRegStar, FaStar, FaThumbsDown, FaThumbsUp, FaTrash } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';

import { usePostActions } from './../model';

export const PostDetailsPage = () => {
  const params = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const post = useAppSelector(selectCurrentPost);
  const isPostLoading = useAppSelector(selectIsCurrentPostLoading);
  const navigate = useNavigate();

  const {
    accountId,
    isFavorite,
    userReaction,
    isUserAuthorized,
    toggleLike,
    toggleDislike,
    toggleFavoritePost,
    comments,
  } = usePostActions(post);

  useEffect(() => {
    if (params.id) {
      dispatch(getCurrentPostThunk({ postId: params.id }));
      dispatch(getCommentsByCurrentPostThunk({ postId: params.id }));
    }
    return () => {
      dispatch(clearComments());
      dispatch(clearCurrentPost());
    };
  }, [dispatch, params.id]);

  const baseLikes = post?.reactions.likes ?? 0;
  const baseDislikes = post?.reactions.dislikes ?? 0;
  const likesCount = baseLikes + (userReaction === 'like' ? 1 : 0);
  const dislikesCount = baseDislikes + (userReaction === 'dislike' ? 1 : 0);

  const handleDelete = () => {
    if (!post) return;
    dispatch(deletePostThunk({ postId: post.id }));
    navigate('/');
  };

  if (isPostLoading) return <PostDetailsSkeleton />;
  if (!post)
    return (
      <Card className={'max-w-xl bg-gray-900 text-center space-y-3'}>
        <h2 className="text-2xl font-semibold">Post is not found</h2>
        <p className="text-gray-300">The post you are looking for doesn’t exist or was removed.</p>
        <div className="flex items-center justify-center">
          <Button variant="secondary" onClick={() => navigate('/')}>
            Go to Home
          </Button>
        </div>
      </Card>
    );

  return (
    <Card className={'max-w-xl bg-gray-900'}>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-gray-100">{post.title}</h2>

        {accountId === post.userId && (
          <Button
            variant="danger"
            onClick={handleDelete}
            className="flex items-center gap-2 self-start sm:self-auto"
          >
            <FaTrash /> Remove
          </Button>
        )}
      </div>

      <p className="text-gray-300 leading-relaxed mb-6">{post.body}</p>

      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-200 hover:border-gray-600 transition"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-gray-300 mb-6">
        <div className="flex gap-3">
          <Button
            onClick={toggleLike}
            disabled={!isUserAuthorized}
            tooltip={!isUserAuthorized ? 'Sign in to like' : undefined}
            className={`flex items-center gap-2 ${userReaction === 'like' ? 'text-green-400' : 'text-white-200'} ${!isUserAuthorized ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            <FaThumbsUp /> {likesCount}
          </Button>

          <Button
            onClick={toggleDislike}
            disabled={!isUserAuthorized}
            tooltip={!isUserAuthorized ? 'Sign in to add to dislike' : undefined}
            className={`flex items-center gap-2 ${userReaction === 'dislike' ? 'text-red-400' : 'text-white-200'} ${!isUserAuthorized ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            <FaThumbsDown /> {dislikesCount}
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 px-2 py-1 rounded-lg text-gray-300 bg-gray-800 border border-gray-700">
            <FaEye /> {post.views}
          </span>

          <Button
            onClick={toggleFavoritePost}
            disabled={!isUserAuthorized}
            tooltip={!isUserAuthorized ? 'Sign in to add to favorites' : undefined}
            className={`flex items-center gap-2 ${isFavorite ? 'text-yellow-400' : 'text-white-200'} ${!isUserAuthorized ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            {isFavorite ? <FaStar /> : <FaRegStar />}
            {isFavorite ? 'In your favorites' : 'Add to favorites'}
          </Button>
        </div>
      </div>

      <AddCommentForm postId={post.id} />

      <div className="mt-6 space-y-3">
        <div className="text-sm uppercase tracking-wide text-gray-400">Comments</div>
        <div className="flex flex-col gap-2">
          {comments.map((comment) => (
            <CommentCard key={comment.id} {...comment} />
          ))}
        </div>
      </div>
    </Card>
  );
};
