import { logoutThunk } from '@entities/user';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { createPostThunk, deletePostThunk, getCurrentPostThunk, getPostsThunk } from './thunk';
import type { IPost } from './types';

interface IPostState {
  initialPosts: IPost[];
  posts: IPost[];
  currentPost?: IPost;
  isPostsLoading?: boolean;
  isCurrentPostLoading?: boolean;
  favorites: IPost[];
  userReactions: Record<string, 'like' | 'dislike'>;
  localPosts: IPost[];
  isAddPostLoading?: boolean;
  isDeletePostLoading?: boolean;
  removedPosts: number[];
}

const initialState: IPostState = {
  initialPosts: [],
  posts: [],
  favorites: [],
  userReactions: {},
  localPosts: [],
  removedPosts: [],
};

export const postListSlice = createSlice({
  name: 'postList',
  initialState,
  reducers: {
    addPost(state, action: PayloadAction<IPost>) {
      state.posts.unshift(action.payload); // добавляем в начало
    },
    removePost(state, action: PayloadAction<number>) {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
    },
    updatePost(state, action: PayloadAction<IPost>) {
      const index = state.posts.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) state.posts[index] = action.payload;
    },
    toggleFavorite: (state, action: PayloadAction<IPost>) => {
      const index = state.favorites.findIndex((post) => post.id === action.payload.id);
      if (index > -1) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(action.payload);
      }
    },
    toggleUserReaction(
      state,
      action: PayloadAction<{ postId: string; reaction: 'like' | 'dislike' }>,
    ) {
      const { postId, reaction } = action.payload;
      const current = state.userReactions[postId];

      if (current === reaction) {
        delete state.userReactions[postId];
      } else {
        state.userReactions[postId] = reaction;
      }
    },
    clearPosts(state) {
      state.posts = [];
      state.isPostsLoading = false;
    },
    clearCurrentPost(state) {
      state.currentPost = undefined;
      state.isCurrentPostLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getPostsThunk.pending, (state) => {
      state.isPostsLoading = true;
    });
    builder.addCase(getPostsThunk.fulfilled, (state, { payload }) => {
      state.initialPosts = payload.posts;
      state.posts = payload.posts.filter((post) => !state.removedPosts.includes(post.id));
      state.isPostsLoading = false;
    });
    builder.addCase(getPostsThunk.rejected, (state) => {
      state.isPostsLoading = false;
    });
    builder.addCase(getCurrentPostThunk.pending, (state) => {
      state.isCurrentPostLoading = true;
    });
    builder.addCase(getCurrentPostThunk.fulfilled, (state, { payload }) => {
      state.currentPost = payload;
      state.isCurrentPostLoading = false;
    });
    builder.addCase(getCurrentPostThunk.rejected, (state, { meta }) => {
      if (Number(meta.arg.postId) > 251) {
        state.currentPost = state.localPosts.find((post) => post.id === Number(meta.arg.postId));
      }
      state.isCurrentPostLoading = false;
    });
    builder.addCase(createPostThunk.pending, (state) => {
      state.isAddPostLoading = true;
    });
    builder.addCase(createPostThunk.fulfilled, (state, { payload }) => {
      state.localPosts.unshift({
        ...payload,
        id: state.initialPosts.length + state.localPosts.length + 1,
      });
      state.isAddPostLoading = false;
    });
    builder.addCase(createPostThunk.rejected, (state) => {
      state.isAddPostLoading = false;
    });
    builder.addCase(deletePostThunk.pending, (state) => {
      state.isDeletePostLoading = true;
    });
    builder.addCase(deletePostThunk.fulfilled, (state, { meta }) => {
      state.removedPosts.push(meta.arg.postId);
      state.isDeletePostLoading = false;
      const inFavsIdx = state.favorites.findIndex((post) => post.id === meta.arg.postId);
      if (inFavsIdx > -1) {
        state.favorites.splice(inFavsIdx, 1);
      }
    });
    builder.addCase(deletePostThunk.rejected, (state, { meta }) => {
      const idx = state.localPosts.findIndex((post) => post.id === meta.arg.postId);
      if (idx > -1) {
        state.localPosts.splice(idx, 1);
      }
      const inFavsIdx = state.favorites.findIndex((post) => post.id === meta.arg.postId);
      if (idx > -1) {
        state.favorites.splice(inFavsIdx, 1);
      }
      state.isDeletePostLoading = false;
    });
    builder.addCase(logoutThunk.fulfilled, (state) => {
      state.favorites = [];
    });
  },
});

export const {
  addPost,
  removePost,
  updatePost,
  toggleFavorite,
  toggleUserReaction,
  clearPosts,
  clearCurrentPost,
} = postListSlice.actions;
export default postListSlice.reducer;
