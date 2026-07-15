import axios from 'axios';

// One pre-configured instance, imported everywhere else instead of raw axios.

const axiosInstance = axios.create({
  baseURL: 'import.meta.env.VITE_API_URL',
  withCredentials: true
});

export default axiosInstance;