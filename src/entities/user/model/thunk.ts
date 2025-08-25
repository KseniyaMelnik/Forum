import { createAsyncThunk } from '@reduxjs/toolkit';
import type { ApiError } from '@shared/api';

import { getAllUsers, login, logout, me } from './../api';
import type { ILoginThunk } from './types';

export const loginThunk = createAsyncThunk(
  'user/login',
  async ({ username, password, navigate }: ILoginThunk, { rejectWithValue }) => {
    try {
      const response = await login({ username, password });
      localStorage.setItem('access_token', response.accessToken);
      localStorage.setItem('refresh_token', response.refreshToken);
      navigate('/');
      return response;
    } catch (e) {
      const { response } = e as ApiError;
      return rejectWithValue(response?.data?.message);
    }
  },
);

export const getAccountThunk = createAsyncThunk(
  'user/getAccount',
  async (_, { rejectWithValue }) => {
    try {
      return await me();
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

export const logoutThunk = createAsyncThunk(
  'user/logout',
  async (removeTokens: () => void, { rejectWithValue }) => {
    try {
      const response = await logout();
      removeTokens();
      return response;
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);

export const getAllUsersThunk = createAsyncThunk(
  'user/allUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await getAllUsers();
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);
