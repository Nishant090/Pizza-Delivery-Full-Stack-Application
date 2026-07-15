import axiosInstance from './axiosInstance';

export const fetchAllOrders = async () => {
  const res = await axiosInstance.get('/orders/admin/all');
  return res.data.data;
};

export const updateOrderStatusApi = async (orderId, status) => {
  const res = await axiosInstance.patch(`orders/admin/${orderId}/status`, { status });
  return res.data.data;
};