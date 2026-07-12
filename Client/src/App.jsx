import { useEffect, useState } from 'react';
import axiosInstance from './api/axiosInstance';
import './App.css'

function App() {
  const [status, setStatus] = useState('checking...');

  useEffect(() => {
    axiosInstance //backend url
      .get('/health') // your Day 1 backend health check route
      .then((res) => setStatus(res.data.message))
      .catch(() => setStatus('Could not reach backend'));
  }, []);

  return <p className="p-6 text-xl font-semibold text-amber-600">{status}</p>;
}

export default App;