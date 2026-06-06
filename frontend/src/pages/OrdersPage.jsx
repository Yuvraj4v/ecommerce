import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../utils/api';
import { PageLoader } from '../components/common/Spinner';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  Pending: 'bg-gray-100 text-gray-700',
  Processing: 'bg-orange-100 text-orange-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
  Refunded: 'bg-purple-100 text-purple-700',
};

const STATUS_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my-orders')
      .then(({ data }) => setOrders(data.orders))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="page-container py-10 animate-fade-in">
      <h1 className="section-title mb-8">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="font-display text-xl font-bold text-dark-800 mb-3">No orders yet</h2>
          <p className="text-dark-400 mb-6">Start shopping to place your first order</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`}
              className="card card-hover p-5 flex flex-col sm:flex-row sm:items-center gap-4 block">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-mono text-sm font-bold text-dark-700">#{order._id.slice(-8).toUpperCase()}</p>
                  <span className={`badge text-xs ${STATUS_COLORS[order.orderStatus]}`}>{order.orderStatus}</span>
                </div>
                <p className="text-xs text-dark-500">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <div className="flex items-center gap-2 mt-2">
                  {order.orderItems?.slice(0, 3).map((item, i) => (
                    <img key={i} src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg border border-dark-100" />
                  ))}
                  {order.orderItems?.length > 3 && (
                    <span className="text-xs text-dark-400">+{order.orderItems.length - 3} more</span>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-dark-400">{order.orderItems?.length} item{order.orderItems?.length !== 1 ? 's' : ''}</p>
                <p className="font-bold text-lg text-dark-900">₹{order.totalAmount?.toLocaleString('en-IN')}</p>
                <p className="text-xs text-brand-500 font-medium mt-1">View Details →</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    api.get(`/orders/${id}`)
      .then(({ data }) => setOrder(data.order))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancelling(true);
    try {
      const { data } = await api.put(`/orders/${id}/cancel`);
      setOrder(data.order);
      toast.success('Order cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally { setCancelling(false); }
  };

  if (loading) return <PageLoader />;
  if (!order) return (
    <div className="page-container py-20 text-center">
      <div className="text-6xl mb-4">❌</div>
      <h2 className="font-display text-2xl font-bold text-dark-800 mb-4">Order not found</h2>
      <Link to="/orders" className="btn-primary">Back to Orders</Link>
    </div>
  );

  const currentStep = STATUS_STEPS.indexOf(order.orderStatus);
  const isCancelled = order.orderStatus === 'Cancelled';

  return (
    <div className="page-container py-10 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Link to="/orders" className="text-sm text-brand-500 hover:text-brand-600 flex items-center gap-1 mb-2">
            ← Back to Orders
          </Link>
          <h1 className="font-display text-2xl font-bold text-dark-900">
            Order #{order._id.slice(-8).toUpperCase()}
          </h1>
          <p className="text-dark-500 text-sm mt-1">
            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`badge text-sm px-3 py-1.5 ${STATUS_COLORS[order.orderStatus]}`}>{order.orderStatus}</span>
          {!['Shipped', 'Delivered', 'Cancelled'].includes(order.orderStatus) && (
            <button onClick={handleCancel} disabled={cancelling}
              className="btn-secondary text-sm py-2 px-4 text-red-600 border-red-200 hover:bg-red-50">
              {cancelling ? 'Cancelling…' : 'Cancel Order'}
            </button>
          )}
        </div>
      </div>

      {/* Progress tracker */}
      {!isCancelled && (
        <div className="card p-6 mb-6">
          <h2 className="font-semibold text-dark-800 mb-5">Order Progress</h2>
          <div className="flex items-center">
            {STATUS_STEPS.map((step, idx) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${idx <= currentStep ? 'bg-brand-500 text-white shadow-glow' : 'bg-dark-100 text-dark-400'}`}>
                    {idx < currentStep ? '✓' : idx + 1}
                  </div>
                  <p className={`text-xs mt-2 font-medium text-center ${idx <= currentStep ? 'text-brand-600' : 'text-dark-400'}`}>{step}</p>
                </div>
                {idx < STATUS_STEPS.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded-full transition-all ${idx < currentStep ? 'bg-brand-500' : 'bg-dark-100'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-6">
            <h2 className="font-display font-bold text-lg text-dark-900 mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.orderItems?.map((item) => (
                <div key={item._id} className="flex items-center gap-4">
                  <img src={item.image} alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl border border-dark-100 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-dark-800 text-sm truncate">{item.name}</p>
                    <p className="text-xs text-dark-400 mt-1">₹{item.price.toLocaleString('en-IN')} × {item.quantity}</p>
                  </div>
                  <p className="font-bold text-dark-900 shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold text-dark-800 mb-3">Order Summary</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-dark-600"><span>Subtotal</span><span>₹{order.subtotal?.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-dark-600"><span>Shipping</span><span>{order.shippingAmount === 0 ? 'FREE' : `₹${order.shippingAmount}`}</span></div>
              <div className="flex justify-between text-dark-600"><span>GST (18%)</span><span>₹{order.taxAmount?.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between font-bold text-dark-900 border-t border-dark-100 pt-2.5 text-base">
                <span>Total</span><span>₹{order.totalAmount?.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-dark-800 mb-3">Shipping Address</h3>
            <div className="text-sm text-dark-600 space-y-1">
              <p>{order.shippingAddress?.street}</p>
              <p>{order.shippingAddress?.city}, {order.shippingAddress?.state}</p>
              <p>{order.shippingAddress?.zipCode}</p>
              <p>{order.shippingAddress?.country}</p>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-semibold text-dark-800 mb-3">Payment</h3>
            <p className="text-sm text-dark-600">{order.paymentMethod}</p>
            <p className={`text-sm font-medium mt-1 ${order.isPaid ? 'text-green-600' : 'text-amber-600'}`}>
              {order.isPaid ? '✓ Paid' : '⏳ Payment Pending'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
