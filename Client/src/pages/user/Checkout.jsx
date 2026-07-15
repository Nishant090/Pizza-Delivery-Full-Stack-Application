import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../../store/cartSlice';
import { createOrder } from '../../api/orders';
import { createRazorpayOrder, verifyPayment } from '../../api/payment';
import { loadRazorpayScript } from '../../utlis/loadRazorpayScript';

const Checkout = () => {
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  // Sum of every item's pre-calculated itemTotal — no need to recompute
  // base+sauce+cheese math here, that was already done once in BuildPizza.
  const grandTotal = items.reduce((sum, item) => sum + item.itemTotal, 0);

  const handlePayment = async () => {
    setError('');
    setProcessing(true);

    try {
    
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Could not load payment gateway. Check your connection.');
      }

      // STEP 2: Ask Razorpay to create THEIR order object, using the
      // cart's current total directly. Notice: NO MongoDB order exists
      
      const razorpayOrder = await createRazorpayOrder(grandTotal);

      const orderPayload = items.map((item) => ({
        baseId: item.baseId,
        sauceId: item.sauceId,
        cheeseId: item.cheeseId,
        vegetableIds: item.vegetableIds,
        quantity: item.quantity,
      }));

      // STEP 3: Configure the Razorpay checkout popup.
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // public key_id — safe to expose client-side
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'PizzaHub',
        description: 'Pizza Order Payment',
        order_id: razorpayOrder.id,

     
        handler: async (response) => {
          try {
          
            const mongoOrder = await createOrder(orderPayload);

         
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: mongoOrder._id,
            });

          
            dispatch(clearCart());
            navigate('/dashboard');
          } catch {
         
            setError('Payment succeeded but order creation failed. Please contact support with your payment ID.');
          }
        },

        // Pre-fills the checkout form with the logged-in user's info,
        // saving them from retyping it — a small but real UX nicety.
        prefill: {
          name: user?.name,
          email: user?.email,
        },

        theme: { color: '#f97316' }, // matches our orange-500 Tailwind accent

      
      };

   
      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (err) {
    
      setError(err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setProcessing(false);
    }
  };

  if (items.length === 0) {
    return <p className="p-6 text-center text-neutral-500">Your cart is empty.</p>;
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h2 className="mb-6 text-2xl font-bold">Checkout</h2>

      <div className="mb-6 rounded border border-neutral-200 p-4">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between border-b border-neutral-100 py-2 text-sm">
            <span>
              {item.base.name} ({item.quantity}x)
            </span>
            <span>₹{item.itemTotal}</span>
          </div>
        ))}
        <div className="flex justify-between pt-3 text-lg font-bold">
          <span>Total</span>
          <span>₹{grandTotal}</span>
        </div>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <button
        type="button"
        onClick={handlePayment}
        disabled={processing}
        className="w-full rounded bg-orange-500 py-3 font-medium text-white hover:bg-orange-600 disabled:opacity-50"
      >
        {processing ? 'Processing...' : `Pay ₹${grandTotal}`}
      </button>
    </div>
  );
};



export default Checkout;