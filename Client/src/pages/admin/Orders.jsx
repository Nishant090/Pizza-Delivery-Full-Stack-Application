import { useEffect, useState } from 'react';
import { fetchAllOrders, updateOrderStatusApi } from '../../api/adminOrders';

// The exact 3 statuses your Order schema's enum allows — defining this
// once here means the dropdown options and the backend's valid values
// can never silently drift out of sync if you're careful to update both
// together whenever this list changes.
const STATUS_OPTIONS = ['Order Received', 'In Kitchen', 'Sent To Delivery'];

const statusColors = {
  'Order Received': 'bg-yellow-100 text-yellow-800',
  'In Kitchen': 'bg-blue-100 text-blue-800',
  'Sent to Delivery': 'bg-green-100 text-green-800',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Tracks which specific order is mid-update, so we can disable JUST
  // that row's dropdown while the request is in flight — prevents
  // double-submitting a status change if admin clicks around quickly.
  const [updatingId, setUpdatingId] = useState(null);

  const loadOrders = async () => {
    try {
      const data = await fetchAllOrders();
      setOrders(data);
    } catch (err) {
      console.error('Failed to load orders', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const updated = await updateOrderStatusApi(orderId, newStatus);

      // Update just this one order in local state with the confirmed
      // result from the backend — same "don't re-fetch what you already
      // know" instinct as the Inventory page.
      setOrders((prev) =>
        prev.map((order) => (order._id === orderId ? { ...order, status: updated.status } : order))
      );
    } catch (err) {
      console.log(err)
      alert('Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <p className="p-6">Loading orders...</p>;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Order Management</h1>

      {orders.length === 0 ? (
        <p className="text-neutral-500">No orders yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded border border-neutral-200 p-4">
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <p className="font-medium">Order #{order._id.slice(-6)}</p>
                  {/* order.user is populated with just name/email from the
                      backend's .populate('user', 'name email') call */}
                  <p className="text-sm text-neutral-500">
                    {order.user?.username} · {order.user?.email}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[order.status]}`}>
                  {order.status}
                </span>
              </div>

              {/* List each pizza in this order, same display pattern as the
                  user-facing Cart page */}
              <div className="mb-3 border-t border-neutral-100 pt-3 text-sm">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between py-1">
                    <span>
                      {item.base.name} · {item.sauce.name} · {item.cheese.name} ({item.quantity}x)
                    </span>
                    <span>₹{item.itemTotal}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                <span className="font-medium">Total: ₹{order.totalAmount}</span>

                
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  disabled={updatingId === order._id}
                  className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;