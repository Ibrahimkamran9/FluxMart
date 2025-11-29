import React from 'react';
import { useShop } from '../context/ShopContext';
import { MOCK_PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Heart } from 'lucide-react';

export const Wishlist: React.FC = () => {
  const { wishlist } = useShop();
  const wishlistProducts = MOCK_PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
        <Heart className="text-red-500 fill-red-500" /> My Wishlist
      </h1>

      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-xl">
          <p className="text-gray-500 text-lg mb-4">Your wishlist is empty.</p>
          <a href="/shop" className="text-blue-600 hover:underline font-medium">Continue Shopping</a>
        </div>
      )}
    </div>
  );
};
