import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-4 animate-fade-in">
      <div className="text-center">
        <div className="font-display text-[10rem] font-black text-dark-100 leading-none select-none">404</div>
        <div className="-mt-8 mb-6">
          <h1 className="font-display text-3xl font-bold text-dark-900 mb-3">Page not found</h1>
          <p className="text-dark-500 max-w-sm mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-primary px-8 py-3.5">Go Home</Link>
          <Link to="/products" className="btn-secondary px-8 py-3.5">Browse Products</Link>
        </div>
      </div>
    </div>
  );
}
