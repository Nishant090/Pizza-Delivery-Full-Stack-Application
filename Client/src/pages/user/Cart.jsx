import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { removeItemFromCart } from '../../store/cartSlice';

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Grand total across ALL pizzas in the cart — sum of each item's
  // already-calculated itemTotal (we computed this once, at add-to-cart
  // time, in BuildPizza — no need to recompute base+sauce+cheese math here).
  const grandTotal = items.reduce((sum, item) => sum + item.itemTotal, 0);

  if (items.length === 0) {
    return (
      <div className="p-6 text-center">
        <p className="mb-4 text-neutral-500">Your cart is empty.</p>
        <Link to="/build-pizza" className="text-orange-600 underline">
          Build a pizza →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold">Your Cart</h2>

      <div className="mb-6 flex flex-col gap-4">
        {items.map((item, index) => (
          // index as key here is acceptable ONLY because this list has
          // no stable unique ID of its own (it's a snapshot object, not
          // a database record) and the list is re-rendered wholesale on
          // every change anyway — not the same risk as a re-orderable
          // list of fetched database records.
          <div key={index} className="rounded border border-neutral-200 p-4">
            <div className="mb-2 flex items-start justify-between">
              <div>
                <p className="font-medium">
                  {item.base.name} · {item.sauce.name} · {item.cheese.name}
                </p>
                {item.vegetables.length > 0 && (
                  <p className="text-sm text-neutral-500">
                    + {item.vegetables.map((v) => v.name).join(', ')}
                  </p>
                )}
                <p className="text-sm text-neutral-500">Qty: {item.quantity}</p>
              </div>

              <button
                type="button"
                onClick={() => dispatch(removeItemFromCart(index))}
                className="text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
            <p className="text-right font-medium">₹{item.itemTotal}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-neutral-200 pt-4">
        <span className="text-xl font-bold">Grand Total</span>
        <span className="text-xl font-bold">₹{grandTotal}</span>
      </div>

      <button
        type="button"
        onClick={() => navigate('/checkout')}
        className="mt-6 w-full rounded bg-orange-500 py-3 font-medium text-white hover:bg-orange-600"
      >
        Proceed to Payment
      </button>
    </div>
  );
};

export default Cart;