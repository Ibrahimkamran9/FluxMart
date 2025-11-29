import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingCart, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full overflow-hidden relative">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col space-y-2">
        {product.discount && (
          <span className="bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">
            -{product.discount}%
          </span>
        )}
        {product.isNew && (
          <span className="bg-blue-900 text-white text-xs font-bold px-2.5 py-1 rounded-md">
            NEW
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={handleToggleWishlist}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-colors ${
          isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white/80 hover:bg-white text-gray-400 hover:text-red-500'
        }`}
      >
        <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
      </button>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative pt-[100%] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
           <button
             onClick={handleAddToCart}
             className="w-full bg-white text-gray-900 font-bold py-3 rounded-lg shadow-lg hover:bg-gray-900 hover:text-white transition-colors flex items-center justify-center gap-2"
           >
             <ShoppingCart size={18} />
             Add to Cart
           </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2 flex items-center space-x-1">
          <Star size={14} className="text-amber-400 fill-amber-400" />
          <span className="text-xs text-gray-500 font-medium">{product.rating} ({product.reviewCount})</span>
        </div>
        <Link to={`/product/${product.id}`} className="text-gray-900 font-bold text-lg mb-1 hover:text-blue-900 line-clamp-2 transition-colors">
          {product.title}
        </Link>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-gray-400 text-sm line-through">${product.originalPrice.toFixed(2)}</span>
            )}
            <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};