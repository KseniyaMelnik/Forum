import type { NavigateFunction } from 'react-router-dom';

interface IAddress {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  country: string;
}

export interface ILoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: 'female' | 'male';
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface ILoginRequest {
  username: string;
  password: string;
}

export interface ILoginThunk extends ILoginRequest {
  navigate: NavigateFunction;
}

export interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: 'female' | 'male';
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: {
    color: string;
    type: string;
  };
  ip: string;
  address: IAddress;
  role: 'admin' | 'user' | 'moderator';
}

export interface IUserState {
  users: IUser[];
  auth?: ILoginResponse;
  account?: IUser;
  isAccountLoading?: boolean;
  isUsersLoading?: boolean;
  isLoginLoading?: boolean;
  loginError?: string;
}
