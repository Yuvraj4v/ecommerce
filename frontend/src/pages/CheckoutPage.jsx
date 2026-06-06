import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const PAYMENT_METHODS = ['Cash on Delivery', 'UPI', 'Credit Card', 'Debit Card', 'Net Banking'];

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India',
    paymentMethod: 'Cash on Delivery',
  });

  const subtotal = cart.totalAmount || 0;
  const shipping = subtotal > 500 ? 0 : 49;
  const tax = parseFloat((subtotal * 0.18).toFixed(2));
  const total = subtotal + shipping + tax;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.items?.length === 0) return toast.error('Your cart is empty');
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        shippingAddress: { street: form.street, city: form.city, state: form.state, zipCode: form.zipCode, country: form.country },
        paymentMethod: form.paymentMethod,
      });
      await clearCart();
      toast.success('Order placed successfully! 🎉');
      navigate(`/orders/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.items?.length === 0) return (
    <div className="page-container py-20 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="font-display text-2xl font-bold text-dark-800 mb-4">Your cart is empty</h2>
      <Link to="/products" className="btn-primary">Browse Products</Link>
    </div>
  );

  return (
    <div className="page-container py-10 animate-fade-in">
      <h1 className="section-title mb-8">Checkout</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ─── Left: Shipping + Payment ─── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping */}
            <div className="card p-6">
              <h2 className="font-display font-bold text-lg text-dark-900 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-brand-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'street', label: 'Street Address', placeholder: '123 Main St, Apt 4B', full: true },
                  { name: 'city', label: 'City', placeholder: 'Mumbai' },
                  { name: 'state', label: 'State', placeholder: 'Maharashtra' },
                  { name: 'zipCode', label: 'ZIP / Pincode', placeholder: '400001' },
                  { name: 'country', label: 'Country', placeholder: 'India' },
                ].map((field) => (
                  <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
                    <label className="block text-sm font-medium text-dark-700 mb-1.5">{field.label}</label>
                    <input type="text" name={field.name} value={form[field.name]}
                      onChange={handleChange} placeholder={field.placeholder}
                      required className="input-field" />
                  </div>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div className="card p-6">
              <h2 className="font-display font-bold text-lg text-dark-900 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-brand-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((method) => (
                  <label key={method}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.paymentMethod === method ? 'border-brand-500 bg-brand-50' : 'border-dark-200 hover:border-dark-300'}`}>
                    <input type="radio" name="paymentMethod" value={method} checked={form.paymentMethod === method}
                      onChange={handleChange} className="accent-brand-500" />
                    <div>
                      <p className="font-semibold text-sm text-dark-800">{method}</p>
                      {method === 'Cash on Delivery' && <p className="text-xs text-dark-400">Pay when you receive</p>}
                      {method === 'UPI' && <p className="text-xs text-dark-400">GPay, PhonePe, Paytm</p>}
                    </div>
                  </label>
                ))}
              </div>
              {form.paymentMethod !== 'Cash on Delivery' && (
                <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
                  💡 For demo purposes, payment is simulated. In production, integrate a real payment gateway.
                </div>
              )}
            </div>
          </div>

          {/* ─── Right: Order Summary ─── */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="font-display font-bold text-lg text-dark-900 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-brand-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                Order Summary
              </h2>

              {/* Items */}
              <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
                {cart.items?.map((item) => (
                  <div key={item._id} className="flex items-center gap-3">
                    <img src={item.product?.images?.[0]?.url} alt={item.product?.name}
                      className="w-12 h-12 object-cover rounded-lg border border-dark-100 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-dark-700 truncate">{item.product?.name}</p>
                      <p className="text-xs text-dark-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-dark-800 shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2.5 text-sm border-t border-dark-100 pt-4">
                <div className="flex justify-between text-dark-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-dark-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between text-dark-600">
                  <span>GST (18%)</span>
                  <span>₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-dark-900 border-t border-dark-200 pt-2.5">
                  <span>Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full py-4 mt-5 text-base rounded-xl">
                {loading ? (
                  <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Placing Order…</>
                ) : `Place Order · ₹${total.toLocaleString('en-IN')}`}
              </button>
              <p className="text-xs text-dark-400 text-center mt-3">🔒 Secure checkout</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
