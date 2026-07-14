// A small lookup object mapping each status to a Tailwind color class.
// This keeps the JSX below clean — no messy inline if/else chains for styling.
const statusColors = {
  'Order Received': 'bg-yellow-100 text-yellow-800',
  'In Kitchen': 'bg-blue-100 text-blue-800',
  'Sent to Delivery': 'bg-green-100 text-green-800',
};

const OrderStatusCard = ({ order }) => {
  return (
    <div className="rounded border border-neutral-200 p-4">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm text-neutral-500">
          Order #{order._id.slice(-6)} {/* last 6 chars — a shorter, readable reference */}
        </p>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[order.status]}`}>
          {order.status}
        </span>
      </div>
      <p className="text-sm text-neutral-600">
        {order.items.length} pizza(s) · ₹{order.totalAmount}
      </p>
    </div>
  );
};

export default OrderStatusCard;