import { selectComments } from '@entities/comment';
import type { IPost } from '@entities/post';
import {
  selectFavorites,
  selectUserReactions,
  toggleFavorite,
  toggleUserReaction,
} from '@entities/post';
import { getAccountId } from '@entities/user';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';

export const usePostActions = (post?: IPost) => {
  const dispatch = useAppDispatch();
  const accountId = useAppSelector(getAccountId);
  const favorites = useAppSelector(selectFavorites);
  const userReactions = useAppSelector(selectUserReactions);
  const postId = post?.id;
  const comments = useAppSelector(selectComments);

  const isFavorite = favorites.some((p) => p.id === postId);
  const userReaction = postId ? userReactions[postId] : null;

  const toggleLike = () => {
    if (postId) dispatch(toggleUserReaction({ postId: String(postId), reaction: 'like' }));
  };

  const toggleDislike = () => {
    if (postId) dispatch(toggleUserReaction({ postId: String(postId), reaction: 'dislike' }));
  };

  const toggleFavoritePost = () => {
    if (post) dispatch(toggleFavorite(post));
  };

  const isUserAuthorized = !!accountId;

  return {
    accountId,
    isFavorite,
    userReaction,
    isUserAuthorized,
    toggleLike,
    toggleDislike,
    toggleFavoritePost,
    comments,
  };
};
