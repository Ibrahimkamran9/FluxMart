import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ShoppingCart, Heart, User, Search, Menu, X, ChevronDown, Facebook, Twitter, Instagram, Linkedin, Shield, CreditCard, CheckCircle } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { cartCount, wishlist, user } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="bg-gray-900 text-white text-xs py-2 text-center px-4">
        <span className="font-medium">Free Shipping on orders over $150!</span>
        <span className="mx-2">|</span>
        <span className="text-gray-300">New arrivals: Get 20% off with code NEW20</span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-gray-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
             <span className="text-2xl font-bold text-gray-900 tracking-tight">FluxMart</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Home</Link>
            <Link to="/shop" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Shop</Link>
            <Link to="/shop?category=Electronics" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Electronics</Link>
            <Link to="/shop?category=Fashion" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Fashion</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">About</Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              {isSearchOpen ? (
                <form onSubmit={handleSearch} className="absolute right-0 top-1/2 -translate-y-1/2 w-64">
                   <input
                    type="text"
                    placeholder="Search..."
                    autoFocus
                    className="w-full pl-4 pr-10 py-1.5 border rounded-full focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => !searchQuery && setIsSearchOpen(false)}
                   />
                   <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                     <Search size={16} />
                   </button>
                </form>
              ) : (
                <button onClick={() => setIsSearchOpen(true)} className="p-2 text-gray-600 hover:text-blue-900 transition-colors">
                  <Search size={22} />
                </button>
              )}
            </div>

            <Link to="/wishlist" className="p-2 text-gray-600 hover:text-blue-900 transition-colors relative">
              <Heart size={22} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-blue-900 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="p-2 text-gray-600 hover:text-blue-900 transition-colors relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-blue-900 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link to={user ? "/account" : "/login"} className="p-2 text-gray-600 hover:text-blue-900 transition-colors">
              {user?.avatar ? (
                <img src={user.avatar} alt="Profile" className="w-6 h-6 rounded-full border border-gray-200" />
              ) : (
                <User size={22} />
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-4 flex flex-col space-y-4 animate-fade-in-down z-40">
           <form onSubmit={handleSearch} className="relative">
             <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-4 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
             />
             <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
               <Search size={18} />
             </button>
           </form>
           <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-gray-800 font-medium py-2 border-b border-gray-50">Home</Link>
           <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-gray-800 font-medium py-2 border-b border-gray-50">Shop All</Link>
           <Link to="/shop?category=Electronics" onClick={() => setIsMenuOpen(false)} className="text-gray-800 font-medium py-2 border-b border-gray-50">Electronics</Link>
           <Link to="/shop?category=Fashion" onClick={() => setIsMenuOpen(false)} className="text-gray-800 font-medium py-2 border-b border-gray-50">Fashion</Link>
           <Link to="/account" onClick={() => setIsMenuOpen(false)} className="text-gray-800 font-medium py-2">My Account</Link>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1 */}
          <div>
            <span className="text-2xl font-bold text-white mb-6 block">FluxMart</span>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium products for a premium lifestyle. We curate the finest electronics, fashion, and home goods for discerning customers worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-900 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-900 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-900 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-900 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/shipping" className="text-gray-400 hover:text-white transition-colors">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-gray-400 hover:text-white transition-colors">Return Policy</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-bold mb-6">Shop Categories</h3>
            <ul className="space-y-4">
              <li><Link to="/shop?category=Electronics" className="text-gray-400 hover:text-white transition-colors">Electronics</Link></li>
              <li><Link to="/shop?category=Fashion" className="text-gray-400 hover:text-white transition-colors">Fashion & Apparel</Link></li>
              <li><Link to="/shop?category=Home" className="text-gray-400 hover:text-white transition-colors">Home & Living</Link></li>
              <li><Link to="/shop?category=Sports" className="text-gray-400 hover:text-white transition-colors">Sports & Outdoors</Link></li>
              <li><Link to="/shop?isNew=true" className="text-gray-400 hover:text-white transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-bold mb-6">Stay Updated</h3>
            <p className="text-gray-400 mb-4">Subscribe to our newsletter and get 10% off your first purchase.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-900 text-white placeholder-gray-500"
              />
              <button className="w-full bg-blue-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-3">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">© 2024 FluxMart. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-500">
               <Shield size={16} /> <span className="text-xs">Secure Checkout</span>
            </div>
            <div className="flex space-x-2 opacity-70">
              <div className="h-6 w-10 bg-gray-700 rounded flex items-center justify-center text-xs">VISA</div>
              <div className="h-6 w-10 bg-gray-700 rounded flex items-center justify-center text-xs">MC</div>
              <div className="h-6 w-10 bg-gray-700 rounded flex items-center justify-center text-xs">AMEX</div>
              <div className="h-6 w-10 bg-gray-700 rounded flex items-center justify-center text-xs">PAY</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};