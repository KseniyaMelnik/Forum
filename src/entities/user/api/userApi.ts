import type { ILoginRequest, ILoginResponse, IUser } from '@entities/user/model/types';
import { apiInstance } from '@shared/api';

const BASE_URL = 'user';

export const login = (body: ILoginRequest): Promise<ILoginResponse> => {
  return apiInstance.post(`${BASE_URL}/login`, body);
};

export const me = (): Promise<IUser> => {
  return apiInstance.get(`${BASE_URL}/me`);
};

export const logout = () => {
  return apiInstance.post(`auth/logout`);
};

export const getAllUsers = (): Promise<{ users: IUser[] }> => {
  return apiInstance.get(`${BASE_URL}?limit=0`);
};
