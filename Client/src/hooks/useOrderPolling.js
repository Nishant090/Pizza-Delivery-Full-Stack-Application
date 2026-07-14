import { useState, useEffect } from 'react';
import { fetchMyOrders } from '../api/orders';

// A custom hook is just a regular function that uses other hooks inside

const useOrderPolling = (intervalMs = 5000) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // guards against setting state after unmount — explained below

    const poll = async () => {
      try {
        const data = await fetchMyOrders();
        if (isMounted) {
          setOrders(data);
          setLoading(false);
        }
      } catch (err) {
        console.error('Polling failed', err);
      }
    };

    poll(); // fetch immediately on mount, don't wait for the first interval tick

    const intervalId = setInterval(poll, intervalMs);
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [intervalMs]);

  return { orders, loading };
};

export default useOrderPolling;