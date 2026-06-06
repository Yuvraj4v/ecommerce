import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/common/StarRating';
import { PageLoader } from '../components/common/Spinner';
import ProductCard from '../components/common/ProductCard';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuth, user } = useAuth();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data.product);
        setActiveImg(0);
        // Fetch related products
        const rel = await api.get(`/products?category=${data.product.category}&limit=4`);
        setRelated(rel.data.products.filter((p) => p._id !== id));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = async () => {
    setAdding(true);
    await addToCart(product._id, qty);
    setAdding(false);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!review.comment.trim()) return toast.error('Please write a comment');
    setSubmittingReview(true);
    try {
      const { data } = await api.post(`/products/${id}/reviews`, review);
      setProduct(data.product);
      setReview({ rating: 5, comment: '' });
      toast.success('Review submitted!');
      setActiveTab('reviews');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!product) return (
    <div className="page-container py-20 text-center">
      <div className="text-6xl mb-4">😕</div>
      <h2 className="font-display text-2xl font-bold text-dark-800 mb-4">Product not found</h2>
      <Link to="/products" className="btn-primary">Back to Products</Link>
    </div>
  );

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const imgSrc = imgError
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=f97316&color=fff&size=600`
    : product.images?.[activeImg]?.url;

  return (
    <div className="animate-fade-in">
      <div className="page-container py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-dark-400 mb-8">
          <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-brand-500 transition-colors">Products</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-brand-500 transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-dark-600 truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* ─── Images ─── */}
          <div className="space-y-4">
            <div className="card overflow-hidden aspect-square bg-dark-50">
              <img src={imgSrc} alt={product.name} onError={() => setImgError(true)}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => { setActiveImg(i); setImgError(false); }}
                    className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-brand-500 shadow-glow' : 'border-dark-200 hover:border-brand-300'}`}>
                    <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ─── Details ─── */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="badge badge-orange">{product.category}</span>
                {product.featured && <span className="badge bg-amber-100 text-amber-700">⭐ Featured</span>}
                {product.stock === 0 && <span className="badge badge-red">Out of Stock</span>}
              </div>
              <p className="text-brand-500 font-semibold text-sm mb-1">{product.brand}</p>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-dark-900 leading-tight mb-3">{product.name}</h1>
              <div className="flex items-center gap-3">
                <StarRating rating={product.rating} numReviews={product.numReviews} size="md" />
                <span className="text-sm text-dark-500">{product.numReviews} reviews</span>
                <span className="text-sm text-dark-400">·</span>
                <span className="text-sm text-green-600 font-medium">{product.sold} sold</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 bg-dark-50 rounded-2xl p-4">
              <span className="font-display text-4xl font-bold text-dark-900">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-dark-400 line-through mb-1">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  <span className="badge bg-green-100 text-green-700 text-sm mb-1">{discount}% OFF</span>
                </>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500'}`} />
              <span className={`text-sm font-medium ${product.stock > 10 ? 'text-green-700' : product.stock > 0 ? 'text-amber-700' : 'text-red-600'}`}>
                {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left!` : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity + Add to Cart */}
            {product.stock > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-dark-700">Quantity:</span>
                  <div className="flex items-center border border-dark-200 rounded-xl overflow-hidden">
                    <button onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-dark-100 transition-colors text-dark-600 font-bold">−</button>
                    <span className="w-12 h-10 flex items-center justify-center font-semibold text-dark-800 border-x border-dark-200">{qty}</span>
                    <button onClick={() => setQty(Math.min(product.stock, qty + 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-dark-100 transition-colors text-dark-600 font-bold">+</button>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={handleAddToCart} disabled={adding}
                    className="btn-primary flex-1 py-4 text-base rounded-xl">
                    {adding ? (
                      <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Adding…</>
                    ) : (
                      <><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg> Add to Cart</>
                    )}
                  </button>
                  <Link to="/cart" className="btn-secondary py-4 px-5 rounded-xl">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </Link>
                </div>
              </div>
            )}

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span key={tag} className="badge badge-gray">#{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ─── Tabs ─── */}
        <div className="mt-16">
          <div className="flex gap-1 border-b border-dark-200 mb-8">
            {['description', 'specifications', 'reviews'].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${activeTab === tab ? 'border-brand-500 text-brand-600' : 'border-transparent text-dark-500 hover:text-dark-700'}`}>
                {tab} {tab === 'reviews' && `(${product.numReviews})`}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="prose max-w-none text-dark-600 leading-relaxed">
              <p className="text-base">{product.description}</p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="max-w-xl">
              {product.specifications?.length > 0 ? (
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-dark-100">
                    {product.specifications.map((spec) => (
                      <tr key={spec.key} className="hover:bg-dark-50 transition-colors">
                        <td className="py-3 pr-8 font-semibold text-dark-700 w-1/3">{spec.key}</td>
                        <td className="py-3 text-dark-600">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : <p className="text-dark-400">No specifications available.</p>}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {/* Review summary */}
              <div className="card p-6 flex items-center gap-8">
                <div className="text-center">
                  <p className="font-display text-6xl font-bold text-dark-900">{product.rating.toFixed(1)}</p>
                  <StarRating rating={product.rating} size="lg" showCount={false} />
                  <p className="text-sm text-dark-500 mt-1">{product.numReviews} reviews</p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = product.reviews?.filter((r) => r.rating === star).length || 0;
                    const pct = product.numReviews ? Math.round((count / product.numReviews) * 100) : 0;
                    return (
                      <div key={star} className="flex items-center gap-3 text-sm">
                        <span className="text-dark-500 w-3">{star}</span>
                        <svg className="w-3.5 h-3.5 text-amber-400 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                        <div className="flex-1 h-2 bg-dark-100 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-dark-400 w-8 text-right">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Write review */}
              {isAuth && (
                <div className="card p-6">
                  <h3 className="font-display font-semibold text-dark-800 mb-4">Write a Review</h3>
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-2">Your Rating</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button type="button" key={s} onClick={() => setReview((r) => ({ ...r, rating: s }))}>
                            <svg className={`w-7 h-7 transition-colors ${s <= review.rating ? 'text-amber-400' : 'text-dark-200'}`} fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-2">Your Review</label>
                      <textarea value={review.comment} onChange={(e) => setReview((r) => ({ ...r, comment: e.target.value }))}
                        rows={4} placeholder="Share your experience with this product…"
                        className="input-field resize-none" required />
                    </div>
                    <button type="submit" disabled={submittingReview} className="btn-primary">
                      {submittingReview ? 'Submitting…' : 'Submit Review'}
                    </button>
                  </form>
                </div>
              )}

              {/* Reviews list */}
              <div className="space-y-4">
                {product.reviews?.length === 0 ? (
                  <p className="text-dark-400 text-center py-8">No reviews yet. Be the first!</p>
                ) : (
                  product.reviews?.map((r) => (
                    <div key={r._id} className="card p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-sm">
                            {r.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-dark-800">{r.name}</p>
                            <StarRating rating={r.rating} size="sm" showCount={false} />
                          </div>
                        </div>
                        <span className="text-xs text-dark-400">{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <p className="text-dark-600 text-sm leading-relaxed">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* ─── Related Products ─── */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="section-title mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.slice(0, 4).map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
