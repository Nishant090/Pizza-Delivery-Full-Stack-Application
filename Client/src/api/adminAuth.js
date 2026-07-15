import axiosInstance from './axiosInstance';

export const adminLoginApi = async (email, password) => {
  const res = await axiosInstance.post('/admin/auth/login', { email, password });
  return res.data;
};

export const adminLogoutApi = async () => {
  const res = await axiosInstance.post('/admin/auth/logout');
  return res.data;
};

export const adminCheckAuthApi = async () => {
  const res = await axiosInstance.get('/admin/auth/me');
  return res.data;
};