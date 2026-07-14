import axiosInstance from './axiosInstance';

export const createOrder = async (items) => {
  const res = await axiosInstance.post('/orders', { items });
  return res.data.data; // the created Order document
};

export const fetchMyOrders = async () => {
  const res = await axiosInstance.get('/orders/my-orders');
  return res.data.data;
};