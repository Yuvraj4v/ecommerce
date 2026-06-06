import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import { ProductCardSkeleton } from '../components/common/Spinner';

const CATEGORIES = [
  { name: 'Electronics', icon: '💻', color: 'from-blue-500 to-indigo-600', bg: 'bg-blue-50' },
  { name: 'Clothing', icon: '👕', color: 'from-pink-500 to-rose-600', bg: 'bg-pink-50' },
  { name: 'Books', icon: '📚', color: 'from-amber-500 to-orange-600', bg: 'bg-amber-50' },
  { name: 'Home & Kitchen', icon: '🏠', color: 'from-green-500 to-emerald-600', bg: 'bg-green-50' },
  { name: 'Sports', icon: '⚽', color: 'from-cyan-500 to-teal-600', bg: 'bg-cyan-50' },
  { name: 'Beauty', icon: '💄', color: 'from-purple-500 to-violet-600', bg: 'bg-purple-50' },
];

const STATS = [
  { label: 'Products', value: '10,000+' },
  { label: 'Happy Customers', value: '50K+' },
  { label: 'Brands', value: '500+' },
  { label: 'Cities Served', value: '200+' },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const [featRes, newRes] = await Promise.all([
          api.get('/products?featured=true&limit=4'),
          api.get('/products?limit=8&sort=newest'),
        ]);
        setFeatured(featRes.data.products);
        setNewArrivals(newRes.data.products);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchHome();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <div className="animate-fade-in">
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-700/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl" />
        </div>

        <div className="page-container relative py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-semibold px-4 py-2 rounded-full mb-6 animate-slide-up">
              <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-pulse" />
              Free shipping on orders above ₹500
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight animate-slide-up">
              Shop the Future,
              <br />
              <span className="text-gradient">Today.</span>
            </h1>
            <p className="text-dark-300 text-lg md:text-xl mb-10 leading-relaxed animate-slide-up">
              Discover premium products across every category. Unbeatable prices, lightning-fast delivery, and a shopping experience you'll love.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto animate-slide-up">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for products, brands…"
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/15 backdrop-blur-sm transition-all"
                />
              </div>
              <button type="submit" className="btn-primary px-6 py-4 shrink-0 rounded-xl">
                Search
              </button>
            </form>

            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {['Sony Headphones', 'MacBook', 'Yoga Mat', 'Skincare'].map((s) => (
                <button key={s} onClick={() => navigate(`/products?search=${encodeURIComponent(s)}`)}
                  className="text-xs text-dark-400 hover:text-brand-400 border border-dark-700 hover:border-brand-500 px-3 py-1.5 rounded-full transition-all">
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ────────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-dark-100">
        <div className="page-container py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-dark-100">
            {STATS.map((s) => (
              <div key={s.label} className="text-center px-4">
                <p className="font-display text-3xl font-bold text-brand-500">{s.value}</p>
                <p className="text-sm text-dark-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Categories ───────────────────────────────────────────────────── */}
      <section className="page-container py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-brand-500 font-semibold text-sm mb-1">Browse by</p>
            <h2 className="section-title">Shop by Category</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-brand-500 hover:text-brand-600 transition-colors hidden sm:block">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.name} to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="card card-hover p-5 flex flex-col items-center text-center gap-3 cursor-pointer group">
              <div className={`w-14 h-14 ${cat.bg} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <span className="text-sm font-semibold text-dark-700 group-hover:text-brand-600 transition-colors leading-snug">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── Featured Products ─────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-brand-50 to-orange-50 py-16">
        <div className="page-container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-brand-500 font-semibold text-sm mb-1">Handpicked for you</p>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/products?featured=true" className="text-sm font-semibold text-brand-500 hover:text-brand-600 hidden sm:block">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array(4).fill(0).map((_, i) => <ProductCardSkeleton key={i} />)
              : featured.map((p) => <ProductCard key={p._id} product={p} />)
            }
          </div>
        </div>
      </section>

      {/* ─── Value Props ─────────────────────────────────────────────────── */}
      <section className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹500. Express delivery available.' },
            { icon: '🔄', title: 'Easy Returns', desc: '30-day hassle-free return policy on all products.' },
            { icon: '🔒', title: 'Secure Payment', desc: 'Your payment info is always safe and encrypted.' },
          ].map((v) => (
            <div key={v.title} className="card p-6 flex items-start gap-4 card-hover">
              <div className="text-4xl shrink-0">{v.icon}</div>
              <div>
                <h3 className="font-display font-semibold text-dark-800 mb-1">{v.title}</h3>
                <p className="text-sm text-dark-500 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── New Arrivals ─────────────────────────────────────────────────── */}
      <section className="page-container pb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-brand-500 font-semibold text-sm mb-1">Just landed</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-brand-500 hover:text-brand-600 hidden sm:block">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading
            ? Array(8).fill(0).map((_, i) => <ProductCardSkeleton key={i} />)
            : newArrivals.map((p) => <ProductCard key={p._id} product={p} />)
          }
        </div>
        <div className="text-center mt-10">
          <Link to="/products" className="btn-primary px-8 py-3.5 text-base">
            Browse All Products
          </Link>
        </div>
      </section>

      {/* ─── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="page-container pb-16">
        <div className="relative overflow-hidden bg-gradient-to-r from-dark-900 to-brand-900 rounded-3xl p-10 md:p-16 text-white text-center">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-400 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-brand-300 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
            <p className="text-dark-300 text-lg mb-8">Join 50,000+ happy customers. Sign up free and get 10% off your first order.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup" className="btn-primary px-8 py-4 text-base rounded-xl">Create Free Account</Link>
              <Link to="/products" className="btn-secondary px-8 py-4 text-base rounded-xl bg-white/10 border-white/20 text-white hover:bg-white/20">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
