import api from './axios';

export const registerApi = (data: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}) => api.post<{ accessToken: string; refreshToken: string }>('/auth/register', data);

export const loginApi = (data: { email: string; password: string }) =>
  api.post<{ accessToken: string; refreshToken: string }>('/auth/login', data);

export const logoutApi = () => api.post('/auth/logout');
