import { apiInstance } from '@shared/api';

import type { IPost } from './../model';

const BASE_URL = 'posts';

export const getPosts = (): Promise<{ posts: IPost[] }> => {
  return apiInstance.get(`${BASE_URL}?limit=0`);
};

export const getPost = (postId: string): Promise<IPost> => {
  return apiInstance.get(`${BASE_URL}/${postId}`);
};

export const addPost = (body: IPost): Promise<IPost> => {
  return apiInstance.post(`${BASE_URL}/add`, body);
};

export const deletePost = (postId: number): Promise<IPost> => {
  return apiInstance.delete(`${BASE_URL}/${postId}`);
};
