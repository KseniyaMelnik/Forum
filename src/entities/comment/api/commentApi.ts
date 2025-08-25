import { apiInstance } from '@shared/api';

import type { IComment } from './../model';

const BASE_URL = 'comments';

export const getCommentsByCurrentPost = (postId: string): Promise<{ comments: IComment[] }> => {
  return apiInstance.get(`${BASE_URL}/post/${postId}`);
};
