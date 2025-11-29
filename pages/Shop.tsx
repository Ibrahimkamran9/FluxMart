import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { Filter, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { FilterState } from '../types';

export const Shop: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';
  const initialNew = searchParams.get('isNew') === 'true';

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    minPrice: 0,
    maxPrice: 1000,
    rating: null,
    searchQuery: initialSearch,
    sort: 'featured'
  });

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS;

    if (filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);

    if (filters.rating) {
      result = result.filter(p => p.rating >= filters.rating!);
    }

    if (initialNew) {
      result = result.filter(p => p.isNew);
    }

    // Sorting
    switch (filters.sort) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result = [...result].filter(p => p.isNew).concat([...result].filter(p => !p.isNew)); // Mock sort
        break;
      default:
        // Featured default logic
        break;
    }

    return result;
  }, [filters, initialNew]);

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm mb-8">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
             {filters.searchQuery ? `Search results for "${filters.searchQuery}"` : 'Shop All Products'}
          </h1>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
             <p className="text-gray-500">{filteredProducts.length} results found</p>
             <div className="flex items-center gap-4 w-full sm:w-auto">
               <button
                 className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm w-full justify-center"
                 onClick={() => setIsMobileFilterOpen(true)}
               >
                 <Filter size={18} /> Filters
               </button>
               <div className="relative flex items-center w-full sm:w-64">
                 <span className="absolute left-3 text-gray-400 text-sm">Sort by:</span>
                 <select
                   className="w-full pl-16 pr-8 py-2 border border-gray-300 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
                   value={filters.sort}
                   onChange={(e) => handleFilterChange('sort', e.target.value)}
                 >
                   <option value="featured">Featured</option>
                   <option value="price-low">Price: Low to High</option>
                   <option value="price-high">Price: High to Low</option>
                   <option value="newest">Newest Arrivals</option>
                 </select>
                 <ChevronDown size={16} className="absolute right-3 text-gray-500 pointer-events-none" />
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Categories</h3>
              <div className="space-y-2">
                {CATEGORIES.map(cat => (
                  <label key={cat} className="flex items-center space-x-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === cat}
                      onChange={() => handleFilterChange('category', cat)}
                      className="text-gray-900 focus:ring-gray-900 accent-gray-900"
                    />
                    <span className={`text-gray-600 group-hover:text-gray-900 transition-colors ${filters.category === cat ? 'font-medium text-gray-900' : ''}`}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Price Range</h3>
              <div className="space-y-4">
                 <input
                   type="range"
                   min="0"
                   max="1000"
                   value={filters.maxPrice}
                   onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
                   className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
                 />
                 <div className="flex justify-between text-sm text-gray-600">
                    <span>$0</span>
                    <span>${filters.maxPrice}</span>
                 </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2, 1].map(stars => (
                  <button
                    key={stars}
                    onClick={() => handleFilterChange('rating', filters.rating === stars ? null : stars)}
                    className={`flex items-center space-x-2 w-full px-2 py-1 rounded transition-colors ${filters.rating === stars ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
                  >
                     <div className="flex text-amber-400">
                       {[...Array(5)].map((_, i) => (
                         <span key={i} className={i < stars ? "fill-current" : "text-gray-300"}>★</span>
                       ))}
                     </div>
                     <span className="text-sm text-gray-500">& Up</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                <SlidersHorizontal size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                <button
                  onClick={() => setFilters({ ...filters, category: 'All', minPrice: 0, maxPrice: 1000, rating: null, searchQuery: '' })}
                  className="mt-4 text-gray-900 underline hover:text-black"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setIsMobileFilterOpen(false)}>
           <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 shadow-2xl overflow-y-auto" onClick={e => e.stopPropagation()}>
             <div className="flex justify-between items-center mb-8">
               <h2 className="text-xl font-bold">Filters</h2>
               <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                 <X size={24} />
               </button>
             </div>
             {/* Copy of Sidebar content for Mobile */}
             <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-bold uppercase mb-4">Categories</h3>
                  <div className="space-y-2">
                    {CATEGORIES.map(cat => (
                      <label key={cat} className="flex items-center space-x-3 py-2">
                        <input
                          type="radio"
                          name="mobile-cat"
                          checked={filters.category === cat}
                          onChange={() => handleFilterChange('category', cat)}
                          className="w-5 h-5 text-gray-900 focus:ring-gray-900 accent-gray-900"
                        />
                        <span className="text-lg">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {/* Other filters... simplified for mobile view brevity */}
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg mt-8"
                >
                  Show Results
                </button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};