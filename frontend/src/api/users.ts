import api from './axios';
import type { User } from '../store/profileSlice';

export const getProfileApi = () => api.get<User>('/users/profile');

export const updateProfileApi = (data: {
  firstName?: string;
  lastName?: string;
  birthDate?: string;
  about?: string;
  phone?: string;
}) => api.put<User>('/users/profile', data);

export const uploadAvatarApi = (file: File) => {
  const form = new FormData();
  form.append('avatar', file);
  return api.patch<User>('/users/avatar', form);
};
