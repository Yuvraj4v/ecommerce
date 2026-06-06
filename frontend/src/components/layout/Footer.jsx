import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 text-dark-300 mt-20">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-white">Shop<span className="text-brand-400">Verse</span></span>
            </Link>
            <p className="text-sm text-dark-400 leading-relaxed">Premium products, unbeatable prices. Your one-stop destination for everything you need.</p>
            <div className="flex gap-3 mt-5">
              {['twitter', 'instagram', 'facebook'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-lg bg-dark-800 flex items-center justify-center hover:bg-brand-600 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    {s === 'twitter' && <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>}
                    {s === 'instagram' && <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 2h11A4.5 4.5 0 0122 6.5v11a4.5 4.5 0 01-4.5 4.5h-11A4.5 4.5 0 012 17.5v-11A4.5 4.5 0 016.5 2z"/>}
                    {s === 'facebook' && <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Shop', links: [{ to: '/products', label: 'All Products' }, { to: '/products?category=Electronics', label: 'Electronics' }, { to: '/products?category=Clothing', label: 'Clothing' }, { to: '/products?category=Books', label: 'Books' }, { to: '/products?featured=true', label: 'Featured' }] },
            { title: 'Account', links: [{ to: '/login', label: 'Login' }, { to: '/signup', label: 'Sign Up' }, { to: '/dashboard', label: 'Dashboard' }, { to: '/orders', label: 'My Orders' }, { to: '/cart', label: 'Cart' }] },
            { title: 'Support', links: [{ to: '#', label: 'Help Center' }, { to: '#', label: 'Returns' }, { to: '#', label: 'Shipping Info' }, { to: '#', label: 'Track Order' }, { to: '#', label: 'Contact Us' }] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-dark-400 hover:text-brand-400 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">© {year} ShopVerse. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-dark-500">We accept:</span>
            {['Visa', 'MC', 'UPI', 'COD'].map((m) => (
              <span key={m} className="px-2.5 py-1 bg-dark-800 rounded text-xs font-mono text-dark-400 border border-dark-700">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
