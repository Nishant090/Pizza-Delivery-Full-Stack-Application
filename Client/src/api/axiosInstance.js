import axios from 'axios';

// One pre-configured instance, imported everywhere else instead of raw axios.

const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true,
});

export default axiosInstance;