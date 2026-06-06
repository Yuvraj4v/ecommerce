import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import StarRating from './StarRating';

export default function ProductCard({ product }) {
  const { addToCart, cartLoading } = useCart();
  const [imgError, setImgError] = useState(false);
  const [adding, setAdding] = useState(false);

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    await addToCart(product._id, 1);
    setAdding(false);
  };

  const imgSrc = imgError
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=f97316&color=fff&size=400`
    : product.images?.[0]?.url || 'https://via.placeholder.com/400x300?text=No+Image';

  return (
    <Link to={`/products/${product._id}`} className="card card-hover group flex flex-col h-full">
      {/* Image */}
      <div className="relative overflow-hidden bg-dark-50 aspect-[4/3]">
        <img
          src={imgSrc}
          alt={product.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="badge bg-brand-500 text-white text-xs font-bold px-2 py-0.5 rounded-lg shadow-sm">
              -{discount}%
            </span>
          )}
          {product.featured && (
            <span className="badge bg-amber-400 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-lg shadow-sm">
              ⭐ Featured
            </span>
          )}
        </div>
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-dark-900/60 flex items-center justify-center">
            <span className="badge bg-dark-800 text-white px-3 py-1.5 text-sm">Out of Stock</span>
          </div>
        )}
        {/* Quick add button - appears on hover */}
        <div className="absolute bottom-0 inset-x-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || adding}
            className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {adding ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            )}
            {adding ? 'Adding…' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-semibold text-brand-500 uppercase tracking-wider mb-1">{product.brand}</p>
        <h3 className="font-semibold text-dark-800 text-sm leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors mb-2 flex-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3">
          <StarRating rating={product.rating} numReviews={product.numReviews} size="sm" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-dark-900">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-dark-400 line-through ml-2">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${product.stock > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
            {product.stock > 0 ? `${product.stock} left` : 'Sold out'}
          </span>
        </div>
      </div>
    </Link>
  );
}
