import axiosInstance from './axiosInstance';

export const createRazorpayOrder = async (amount) => {
  const res = await axiosInstance.post('/payment/create-order', { amount });
  console.log(res)
  return res.data.order; // Razorpay's order object
};

export const verifyPayment = async (paymentData) => {
  const res = await axiosInstance.post('/payment/verify', paymentData);
  return res.data.data;
};