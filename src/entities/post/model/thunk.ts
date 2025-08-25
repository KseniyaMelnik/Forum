import { createAsyncThunk } from '@reduxjs/toolkit';

import { addPost, deletePost, getPost, getPosts } from './../api';
import type { IPost } from './../model';

export const getPostsThunk = createAsyncThunk(
  'post/getAllPosts',
  async (_, { rejectWithValue }) => {
    try {
      return await getPosts();
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

export const getCurrentPostThunk = createAsyncThunk(
  'post/currentPost',
  async ({ postId }: { postId: string }, { rejectWithValue }) => {
    try {
      return await getPost(postId);
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

export const createPostThunk = createAsyncThunk(
  'post/createPost',
  async ({ post }: { post: IPost }, { rejectWithValue }) => {
    try {
      return await addPost(post);
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

export const deletePostThunk = createAsyncThunk(
  'post/deletePost',
  async ({ postId }: { postId: number }, { rejectWithValue }) => {
    try {
      return await deletePost(postId);
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);
