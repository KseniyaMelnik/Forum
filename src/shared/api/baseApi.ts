import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import axios from 'axios';

export const API_URL = 'https://dummyjson.com/';

class ApiInstance {
  private axios: AxiosInstance;

  constructor() {
    this.axios = axios.create({
      baseURL: API_URL,
      timeout: 120000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          config.headers.set('Authorization', `Bearer ${token}`);
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    this.axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          const refresh = localStorage.getItem('refresh_token');
          if (refresh) {
            try {
              const res = await axios.post(`${API_URL}auth/refresh`, { refreshToken: refresh });
              const newAccess = res.data?.accessToken;
              if (newAccess) {
                localStorage.setItem('access_token', newAccess);
                error.config.headers.Authorization = `Bearer ${newAccess}`;
                return this.axios.request(error.config);
              }
            } catch (e) {
              console.error('Refresh token expired', e);
            }
          }
        }
        return Promise.reject(error);
      },
    );
  }

  async get<T>(endpoint: string, options: AxiosRequestConfig = {}): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.get(endpoint, options);
    return response.data;
  }

  async post<T>(endpoint: string, data?: unknown, options: AxiosRequestConfig = {}): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.post(endpoint, data, options);
    return response.data;
  }

  async delete<T>(endpoint: string, options: AxiosRequestConfig = {}): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.delete(endpoint, options);
    return response.data;
  }
}

export const apiInstance = new ApiInstance();
