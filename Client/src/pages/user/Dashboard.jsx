import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchPizzaOptions } from '../../api/pizzaOptions';
import useOrderPolling from '../../hooks/useOrderPolling';
import OrderStatusCard from '../../components/user/OrderStatusCard';

const Dashboard = () => {
  // We can still read the logged-in user here to personalize the greeting —
  // reading from Redux works from ANY component, not just Navbar.
  const { user } = useSelector((state) => state.auth);
  const { orders, loading: ordersLoading } = useOrderPolling();

  // Local state for this page's own concern: the fetched pizza catalog.
  const [options, setOptions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const data = await fetchPizzaOptions();
        setOptions(data);
      } catch {
        setError('Could not load pizza options. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    loadOptions();
  }, []); // run once, on mount — the catalog doesn't need to refetch on every render

  if (loading) return <p className="p-6">Loading pizza options...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className='p-6'>
      <h1 className="mb-2 text-3xl font-bold">Welcome, {user?.username}!</h1>
      <p className="mb-8 text-neutral-600">Here's what's available today.</p>

      <div className="mb-8">
        <Link
          to="/build-pizza"
          className="inline-block rounded bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600"
        >
          Build Your Own Pizza →
        </Link>
      </div>
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold">Your Orders</h2>
        {ordersLoading ? (
          <p className="text-sm text-neutral-500">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-sm text-neutral-500">No orders yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {orders.map((order) => (
              <OrderStatusCard key={order._id} order={order} />
            ))}
          </div>
        )}
      </div>

      {/*
        Object.entries(options) turns { base: [...], sauce: [...] } into
        an array of [key, value] pairs: [['base', [...]], ['sauce', [...]], ...]
      */}
      {Object.entries(options).map(([category, items]) => (
        <div key={category} className="mb-6">
          <h2 className="mb-3 text-xl font-semibold capitalize">{category}s</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {items.map((item) => (
              <div key={item._id} className="rounded border border-neutral-200 p-3">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-neutral-500">
                  {item.price > 0 ? `+₹ ${item.price}` : 'Included'}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;