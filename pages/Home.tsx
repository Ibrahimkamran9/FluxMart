import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Clock } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';

export const Home: React.FC = () => {
  const trendingProducts = MOCK_PRODUCTS.filter(p => p.isTrending || p.rating > 4.7).slice(0, 4);
  const newArrivals = MOCK_PRODUCTS.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-20">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="text-blue-300 font-bold tracking-wider uppercase mb-4 block">New Season Arrivals</span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Lifestyle Today</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Discover a curated collection of premium electronics, fashion, and home essentials designed for the modern connoisseur.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                Shop Now <ArrowRight size={20} />
              </Link>
              <Link
                to="/shop?isNew=true"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center"
              >
                View New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Trust Indicators */}
      <section className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="p-3 bg-blue-50 text-blue-900 rounded-full">
                <Truck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Free Shipping</h4>
                <p className="text-sm text-gray-500">On all orders over $150</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="p-3 bg-green-50 text-green-700 rounded-full">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Secure Payment</h4>
                <p className="text-sm text-gray-500">100% secure payment</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="p-3 bg-purple-50 text-purple-800 rounded-full">
                <RefreshCw size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">30 Day Returns</h4>
                <p className="text-sm text-gray-500">Money back guarantee</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="p-3 bg-orange-50 text-orange-700 rounded-full">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">24/7 Support</h4>
                <p className="text-sm text-gray-500">Dedicated support team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/shop?category=Electronics" className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Electronics"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Electronics</h3>
                <span className="inline-flex items-center text-sm font-medium hover:underline">Explore <ArrowRight size={14} className="ml-1" /></span>
              </div>
            </Link>
            <Link to="/shop?category=Fashion" className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Fashion"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Fashion</h3>
                <span className="inline-flex items-center text-sm font-medium hover:underline">Explore <ArrowRight size={14} className="ml-1" /></span>
              </div>
            </Link>
            <Link to="/shop?category=Home%20%26%20Living" className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Home"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Home & Living</h3>
                <span className="inline-flex items-center text-sm font-medium hover:underline">Explore <ArrowRight size={14} className="ml-1" /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
              <p className="text-gray-500">Top picks for you this week</p>
            </div>
            <Link to="/shop" className="text-blue-900 font-medium hover:text-black flex items-center gap-1 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-16 container mx-auto px-4">
        <div className="bg-blue-900 rounded-3xl overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-8 md:p-16 relative z-10">
            <div className="text-white">
              <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm mb-6 inline-block">Limited Time Offer</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Get 50% Off<br />Winter Collection</h2>
              <p className="text-blue-100 text-lg mb-8 max-w-md">Upgrade your wardrobe with our premium winter essentials. Use code WINTER50 at checkout.</p>
              <Link to="/shop" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block shadow-lg">
                Shop Collection
              </Link>
            </div>
            <div className="hidden md:block">
              <img
                 src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                 alt="Shoe"
                 className="transform rotate-[-15deg] drop-shadow-2xl hover:rotate-0 transition-transform duration-500 w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};