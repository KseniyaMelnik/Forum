import { createAsyncThunk } from '@reduxjs/toolkit';

import { getCommentsByCurrentPost } from './../api';

export const getCommentsByCurrentPostThunk = createAsyncThunk(
  'comments/byCurrentPost',
  async ({ postId }: { postId: string }, { rejectWithValue }) => {
    try {
      return await getCommentsByCurrentPost(postId);
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);
