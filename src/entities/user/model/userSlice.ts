import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { getAccountThunk, getAllUsersThunk, loginThunk, logoutThunk } from './thunk';
import type { IUser, IUserState } from './types';

const initialState: IUserState = {
  users: [],
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    editUser(state, action: PayloadAction<IUser>) {
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) state.users[index] = action.payload;
    },
    editAccount(state, action: PayloadAction<IUser>) {
      state.account = action.payload;
    },
    resetLoginError(state) {
      state.loginError = undefined;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginThunk.pending, (state) => {
      state.isLoginLoading = true;
      state.loginError = undefined;
    });
    builder.addCase(loginThunk.fulfilled, (state, { payload }) => {
      state.auth = payload;
      state.isLoginLoading = false;
    });
    builder.addCase(loginThunk.rejected, (state, { payload }) => {
      state.isLoginLoading = false;
      state.loginError = payload as string;
    });
    builder.addCase(getAccountThunk.pending, (state) => {
      state.isAccountLoading = true;
    });
    builder.addCase(getAccountThunk.fulfilled, (state, { payload }) => {
      state.account = payload;
      state.isAccountLoading = false;
    });
    builder.addCase(getAccountThunk.rejected, (state) => {
      state.isAccountLoading = false;
    });
    builder.addCase(logoutThunk.pending, (state) => {
      state.isAccountLoading = true;
    });
    builder.addCase(logoutThunk.fulfilled, (state) => {
      state.account = undefined;
      state.auth = undefined;
      state.isAccountLoading = false;
    });
    builder.addCase(logoutThunk.rejected, (state) => {
      state.isAccountLoading = false;
    });
    builder.addCase(getAllUsersThunk.pending, (state) => {
      state.isUsersLoading = true;
    });
    builder.addCase(getAllUsersThunk.fulfilled, (state, { payload }) => {
      state.users = payload.users;
      state.isUsersLoading = false;
    });
    builder.addCase(getAllUsersThunk.rejected, (state) => {
      state.isUsersLoading = false;
    });
  },
});

export const { editUser, editAccount, resetLoginError } = userSlice.actions;

export default userSlice.reducer;
