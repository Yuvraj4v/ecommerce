import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { PageLoader } from '../components/common/Spinner';

const STATUS_COLORS = {
  Pending: 'badge-gray',
  Processing: 'badge-orange',
  Shipped: 'bg-blue-100 text-blue-700',
  Delivered: 'badge-green',
  Cancelled: 'badge-red',
  Refunded: 'bg-purple-100 text-purple-700',
};

export default function DashboardPage() {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India',
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [changingPw, setChangingPw] = useState(false);

  useEffect(() => {
    if (activeTab === 'orders') {
      setOrdersLoading(true);
      api.get('/orders/my-orders')
        .then(({ data }) => setOrders(data.orders))
        .catch(() => {})
        .finally(() => setOrdersLoading(false));
    }
  }, [activeTab]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', {
        name: form.name, phone: form.phone,
        address: { street: form.street, city: form.city, state: form.state, zipCode: form.zipCode, country: form.country },
      });
      updateUser(data.user);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally { setSaving(false); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) return toast.error('Passwords do not match');
    if (pwForm.newPassword.length < 6) return toast.error('Password must be at least 6 characters');
    setChangingPw(true);
    try {
      await api.put('/auth/change-password', { currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed successfully!');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally { setChangingPw(false); }
  };

  const TABS = [
    { id: 'profile', label: 'My Profile', icon: '👤' },
    { id: 'orders', label: 'My Orders', icon: '📦' },
    { id: 'security', label: 'Security', icon: '🔒' },
  ];

  return (
    <div className="page-container py-10 animate-fade-in">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-brand-400 to-brand-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-glow">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-dark-900">{user?.name}</h1>
          <p className="text-dark-500 text-sm">{user?.email} · <span className="capitalize">{user?.role}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="card p-3 space-y-1">
            {TABS.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-brand-500 text-white' : 'text-dark-600 hover:bg-dark-100'}`}>
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-xl text-dark-900 mb-6">Personal Information</h2>
              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-dark-700 mb-1.5">Full Name</label>
                    <input type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-1.5">Email</label>
                    <input type="email" value={user?.email} disabled className="input-field bg-dark-50 cursor-not-allowed opacity-60" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-1.5">Phone</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="+91 98765 43210" className="input-field" />
                  </div>
                </div>

                <div className="border-t border-dark-100 pt-5">
                  <h3 className="font-semibold text-dark-800 mb-4">Shipping Address</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { name: 'street', label: 'Street', full: true, placeholder: '123 Main Street' },
                      { name: 'city', label: 'City', placeholder: 'Mumbai' },
                      { name: 'state', label: 'State', placeholder: 'Maharashtra' },
                      { name: 'zipCode', label: 'Pincode', placeholder: '400001' },
                      { name: 'country', label: 'Country', placeholder: 'India' },
                    ].map((f) => (
                      <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">{f.label}</label>
                        <input type="text" value={form[f.name]} placeholder={f.placeholder}
                          onChange={(e) => setForm((prev) => ({ ...prev, [f.name]: e.target.value }))}
                          className="input-field" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="submit" disabled={saving} className="btn-primary px-8 py-3">
                    {saving ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-xl text-dark-900">Order History</h2>
              {ordersLoading ? (
                <PageLoader />
              ) : orders.length === 0 ? (
                <div className="card p-12 text-center">
                  <div className="text-5xl mb-4">📦</div>
                  <h3 className="font-semibold text-dark-700 mb-2">No orders yet</h3>
                  <p className="text-dark-400 text-sm mb-6">Your orders will appear here</p>
                  <Link to="/products" className="btn-primary">Start Shopping</Link>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order._id} className="card p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <p className="text-xs text-dark-400 mb-1">Order ID</p>
                        <p className="font-mono text-sm font-semibold text-dark-700">#{order._id.slice(-8).toUpperCase()}</p>
                      </div>
                      <div className="text-sm text-dark-500">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                      <span className={`badge ${STATUS_COLORS[order.orderStatus] || 'badge-gray'} text-xs`}>{order.orderStatus}</span>
                      <div className="text-right">
                        <p className="text-xs text-dark-400">Total</p>
                        <p className="font-bold text-dark-900">₹{order.totalAmount?.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {order.orderItems?.slice(0, 3).map((item) => (
                        <div key={item._id} className="flex items-center gap-2 bg-dark-50 rounded-lg px-3 py-2">
                          <img src={item.image} alt={item.name} className="w-8 h-8 object-cover rounded" />
                          <span className="text-xs text-dark-700 truncate max-w-[120px]">{item.name}</span>
                          <span className="text-xs text-dark-400">×{item.quantity}</span>
                        </div>
                      ))}
                      {order.orderItems?.length > 3 && (
                        <div className="flex items-center px-3 py-2 bg-dark-50 rounded-lg text-xs text-dark-500">
                          +{order.orderItems.length - 3} more
                        </div>
                      )}
                    </div>
                    <Link to={`/orders/${order._id}`} className="text-sm text-brand-500 font-semibold hover:text-brand-600 transition-colors">
                      View Details →
                    </Link>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-xl text-dark-900 mb-6">Change Password</h2>
              <form onSubmit={handleChangePassword} className="space-y-5 max-w-md">
                {[
                  { name: 'currentPassword', label: 'Current Password', placeholder: 'Enter current password' },
                  { name: 'newPassword', label: 'New Password', placeholder: 'At least 6 characters' },
                  { name: 'confirmPassword', label: 'Confirm New Password', placeholder: 'Repeat new password' },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-sm font-medium text-dark-700 mb-1.5">{f.label}</label>
                    <input type="password" value={pwForm[f.name]} placeholder={f.placeholder}
                      onChange={(e) => setPwForm((prev) => ({ ...prev, [f.name]: e.target.value }))}
                      required className="input-field" />
                  </div>
                ))}
                <button type="submit" disabled={changingPw} className="btn-primary px-8 py-3">
                  {changingPw ? 'Changing…' : 'Change Password'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
