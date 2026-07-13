import axiosInstance from './axiosInstance';

export const fetchPizzaOptions = async () => {
  const res = await axiosInstance.get('/pizza-options');
  console.log(res.data.options)
  return res.data.options; // unwrap to just the { base: [...], sauce: [...], ... } object
};