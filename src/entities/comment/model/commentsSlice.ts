import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { getCommentsByCurrentPostThunk } from './thunk';
import type { IComment } from './types';

interface CommentsState {
  comments: IComment[];
  isCommentsLoading?: boolean;
}

const initialState: CommentsState = {
  comments: [],
};

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    addNewComment(state, action: PayloadAction<IComment>) {
      state.comments.unshift(action.payload);
    },
    clearComments(state) {
      state.comments = [];
      state.isCommentsLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getCommentsByCurrentPostThunk.pending, (state) => {
      state.isCommentsLoading = true;
    });
    builder.addCase(getCommentsByCurrentPostThunk.fulfilled, (state, { payload }) => {
      state.comments = payload.comments;
      state.isCommentsLoading = false;
    });
    builder.addCase(getCommentsByCurrentPostThunk.rejected, (state) => {
      state.isCommentsLoading = false;
    });
  },
});

export const { addNewComment, clearComments } = commentsSlice.actions;

export default commentsSlice.reducer;
