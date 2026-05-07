import api from './axios';
import type { Post } from '../store/postsSlice';

export const getPostsApi = (params: { limit: number; offset: number; sort: string }) =>
  api.get<{ total: number; posts: Post[] }>('/posts', { params });

export const createPostApi = (text: string, images: File[]) => {
  const form = new FormData();
  form.append('text', text);
  images.forEach((img) => form.append('images', img));
  return api.post<Post>('/posts', form);
};

export const updatePostApi = (id: string, text: string) =>
  api.put<Post>(`/posts/${id}`, { text });

export const deletePostApi = (id: string) => api.delete(`/posts/${id}`);
