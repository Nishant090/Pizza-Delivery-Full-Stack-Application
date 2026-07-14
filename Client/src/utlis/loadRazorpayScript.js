// Returns a Promise that resolves true/false once Razorpay's script
// has loaded (or failed to load). We load it dynamically, on demand,
// rather than adding a permanent <script> tag in index.html, so pages
// that never need Razorpay don't pay the cost of loading it.
export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};