import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import { ProductCardSkeleton } from '../components/common/Spinner';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys', 'Automotive'];
const SORT_OPTIONS = [
  { value: '', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popular', label: 'Most Popular' },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [showFilters, setShowFilters] = useState(false);

  // Filter state derived from URL params
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const page = parseInt(searchParams.get('page') || '1');

  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (category && category !== 'All') params.set('category', category);
      if (sort) params.set('sort', sort);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      params.set('page', page);
      params.set('limit', '12');

      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, minPrice, maxPrice, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'All') next.set(key, value); else next.delete(key);
    next.delete('page');
    setSearchParams(next);
  };

  const applyPrice = () => {
    const next = new URLSearchParams(searchParams);
    if (localMin) next.set('minPrice', localMin); else next.delete('minPrice');
    if (localMax) next.set('maxPrice', localMax); else next.delete('maxPrice');
    next.delete('page');
    setSearchParams(next);
  };

  const clearFilters = () => {
    setLocalMin(''); setLocalMax('');
    setSearchParams({});
  };

  const hasFilters = search || category !== 'All' || sort || minPrice || maxPrice;

  return (
    <div className="page-container py-10 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">
            {search ? `Results for "${search}"` : category !== 'All' ? category : 'All Products'}
          </h1>
          {!loading && (
            <p className="text-dark-500 text-sm mt-1">
              {pagination.total.toLocaleString()} product{pagination.total !== 1 ? 's' : ''} found
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {hasFilters && (
            <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
              Clear filters
            </button>
          )}
          <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary text-sm py-2 px-4 lg:hidden flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
            Filters
          </button>
          <select value={sort} onChange={(e) => updateParam('sort', e.target.value)}
            className="input-field py-2 text-sm w-auto pr-8">
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* ─── Sidebar Filters ─── */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 shrink-0`}>
          <div className="card p-5 sticky top-24 space-y-6">
            {/* Category */}
            <div>
              <h3 className="font-display font-semibold text-dark-800 mb-3 text-sm uppercase tracking-wide">Category</h3>
              <div className="space-y-1.5">
                {CATEGORIES.map((cat) => (
                  <button key={cat} onClick={() => updateParam('category', cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${(category === cat || (cat === 'All' && !category)) ? 'bg-brand-500 text-white' : 'text-dark-600 hover:bg-dark-100'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-display font-semibold text-dark-800 mb-3 text-sm uppercase tracking-wide">Price Range</h3>
              <div className="space-y-2">
                <input type="number" placeholder="Min ₹" value={localMin} onChange={(e) => setLocalMin(e.target.value)}
                  className="input-field text-sm py-2" />
                <input type="number" placeholder="Max ₹" value={localMax} onChange={(e) => setLocalMax(e.target.value)}
                  className="input-field text-sm py-2" />
                <button onClick={applyPrice} className="btn-primary w-full text-sm py-2">Apply</button>
              </div>
            </div>

            {/* Sort (mobile duplicate) */}
            <div className="lg:hidden">
              <h3 className="font-display font-semibold text-dark-800 mb-3 text-sm uppercase tracking-wide">Sort By</h3>
              <select value={sort} onChange={(e) => updateParam('sort', e.target.value)} className="input-field text-sm py-2">
                {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
        </aside>

        {/* ─── Product Grid ─── */}
        <div className="flex-1 min-w-0">
          {/* Category chips */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6">
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => updateParam('category', cat)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${(category === cat || (cat === 'All' && !category)) ? 'bg-brand-500 text-white border-brand-500' : 'bg-white text-dark-600 border-dark-200 hover:border-brand-400 hover:text-brand-500'}`}>
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array(12).fill(0).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display text-xl font-semibold text-dark-700 mb-2">No products found</h3>
              <p className="text-dark-400 mb-6">Try adjusting your search or filters</p>
              <button onClick={clearFilters} className="btn-primary">Clear All Filters</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((p) => <ProductCard key={p._id} product={p} />)}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <button disabled={page === 1} onClick={() => updateParam('page', page - 1)}
                    className="btn-secondary py-2 px-4 text-sm disabled:opacity-40">← Prev</button>
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                    .filter((p) => p === 1 || p === pagination.pages || Math.abs(p - page) <= 2)
                    .map((p, idx, arr) => (
                      <span key={p}>
                        {idx > 0 && arr[idx - 1] !== p - 1 && <span className="text-dark-400 px-1">…</span>}
                        <button onClick={() => updateParam('page', p)}
                          className={`w-10 h-10 rounded-xl text-sm font-semibold transition-colors ${p === page ? 'bg-brand-500 text-white' : 'bg-white border border-dark-200 text-dark-700 hover:border-brand-400'}`}>
                          {p}
                        </button>
                      </span>
                    ))}
                  <button disabled={page === pagination.pages} onClick={() => updateParam('page', page + 1)}
                    className="btn-secondary py-2 px-4 text-sm disabled:opacity-40">Next →</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
