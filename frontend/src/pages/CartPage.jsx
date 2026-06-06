import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/common/Spinner';

export default function CartPage() {
  const { cart, cartLoading, updateQuantity, removeItem, clearCart } = useCart();
  const { isAuth } = useAuth();

  const subtotal = cart.totalAmount || 0;
  const shipping = subtotal > 500 ? 0 : subtotal > 0 ? 49 : 0;
  const tax = parseFloat((subtotal * 0.18).toFixed(2));
  const total = subtotal + shipping + tax;

  if (!isAuth) return (
    <div className="page-container py-24 text-center animate-fade-in">
      <div className="text-7xl mb-6">🛒</div>
      <h2 className="font-display text-2xl font-bold text-dark-800 mb-3">Your cart is empty</h2>
      <p className="text-dark-500 mb-8">Log in to view your cart or start shopping</p>
      <div className="flex gap-4 justify-center">
        <Link to="/login" className="btn-primary">Log In</Link>
        <Link to="/products" className="btn-secondary">Browse Products</Link>
      </div>
    </div>
  );

  if (cart.items?.length === 0) return (
    <div className="page-container py-24 text-center animate-fade-in">
      <div className="text-7xl mb-6">🛍️</div>
      <h2 className="font-display text-2xl font-bold text-dark-800 mb-3">Your cart is empty</h2>
      <p className="text-dark-500 mb-8">Looks like you haven't added anything yet</p>
      <Link to="/products" className="btn-primary">Start Shopping</Link>
    </div>
  );

  return (
    <div className="page-container py-10 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h1 className="section-title">Shopping Cart</h1>
        <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ─── Cart Items ─── */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items?.map((item) => {
            const product = item.product;
            if (!product) return null;
            const imgSrc = product.images?.[0]?.url || `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=f97316&color=fff`;
            return (
              <div key={item._id} className="card p-4 flex gap-4 animate-fade-in">
                <Link to={`/products/${product._id}`} className="shrink-0">
                  <img src={imgSrc} alt={product.name}
                    className="w-24 h-24 object-cover rounded-xl border border-dark-100 hover:opacity-90 transition-opacity" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/products/${product._id}`}
                        className="font-semibold text-dark-800 hover:text-brand-600 transition-colors text-sm leading-snug line-clamp-2">
                        {product.name}
                      </Link>
                      <p className="text-xs text-dark-400 mt-0.5">₹{item.price.toLocaleString('en-IN')} each</p>
                    </div>
                    <button onClick={() => removeItem(product._id)}
                      className="p-1.5 text-dark-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity control */}
                    <div className="flex items-center border border-dark-200 rounded-xl overflow-hidden">
                      <button onClick={() => updateQuantity(product._id, Math.max(1, item.quantity - 1))}
                        disabled={cartLoading}
                        className="w-9 h-9 flex items-center justify-center hover:bg-dark-100 transition-colors text-dark-600 font-bold disabled:opacity-50">−</button>
                      <span className="w-10 h-9 flex items-center justify-center font-semibold text-dark-800 text-sm border-x border-dark-200">
                        {cartLoading ? <Spinner size="sm" /> : item.quantity}
                      </span>
                      <button onClick={() => updateQuantity(product._id, Math.min(product.stock, item.quantity + 1))}
                        disabled={cartLoading || item.quantity >= product.stock}
                        className="w-9 h-9 flex items-center justify-center hover:bg-dark-100 transition-colors text-dark-600 font-bold disabled:opacity-50">+</button>
                    </div>
                    <p className="font-bold text-dark-900 text-base">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── Order Summary ─── */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24 space-y-4">
            <h2 className="font-display font-bold text-xl text-dark-900">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-dark-600">
                <span>Subtotal ({cart.items?.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-medium text-dark-800">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-dark-600">
                <span>Shipping</span>
                <span className={`font-medium ${shipping === 0 ? 'text-green-600' : 'text-dark-800'}`}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-dark-600">
                <span>GST (18%)</span>
                <span className="font-medium text-dark-800">₹{tax.toLocaleString('en-IN')}</span>
              </div>
              {subtotal > 0 && subtotal < 500 && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
                  Add ₹{(500 - subtotal).toLocaleString('en-IN')} more for free shipping!
                </div>
              )}
              <div className="border-t border-dark-200 pt-3 flex justify-between font-bold text-lg text-dark-900">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn-primary w-full py-4 text-base rounded-xl text-center">
              Proceed to Checkout →
            </Link>
            <Link to="/products" className="btn-ghost w-full py-3 text-sm text-center justify-center">
              ← Continue Shopping
            </Link>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-dark-100">
              {[['🔒', 'Secure'], ['↩️', '30-day return'], ['🚚', 'Fast delivery']].map(([icon, label]) => (
                <div key={label} className="text-center">
                  <div className="text-xl mb-1">{icon}</div>
                  <p className="text-xs text-dark-500 leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
