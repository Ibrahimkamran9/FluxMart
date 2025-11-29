import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Star, Truck, ShieldCheck, Heart, ShoppingCart, Minus, Plus, Share2 } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === Number(id));
  const { addToCart, toggleWishlist, wishlist } = useShop();

  const [mainImage, setMainImage] = useState(product?.image);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('Black'); // Mock variant
  const [selectedSize, setSelectedSize] = useState('M'); // Mock variant

  if (!product) return <div className="text-center py-20">Product not found</div>;

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-white min-h-screen pb-16">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-900">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-gray-900">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
              <img src={mainImage || product.image} alt={product.title} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
               {product.images.map((img, i) => (
                 <button
                   key={i}
                   onClick={() => setMainImage(img)}
                   className={`aspect-square rounded-lg overflow-hidden border-2 ${mainImage === img ? 'border-gray-900' : 'border-transparent hover:border-gray-200'}`}
                 >
                   <img src={img} alt={`View ${i}`} className="w-full h-full object-cover" />
                 </button>
               ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              {product.isNew && <span className="text-blue-900 font-bold text-sm tracking-wider uppercase">New Arrival</span>}
              <button className="text-gray-400 hover:text-gray-900 transition-colors">
                <Share2 size={20} />
              </button>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>

            <div className="flex items-center space-x-4 mb-6">
               <div className="flex items-center text-amber-400">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} size={18} className={i < Math.floor(product.rating) ? "fill-current" : "text-gray-300"} />
                 ))}
               </div>
               <span className="text-gray-500 text-sm">{product.reviewCount} Reviews</span>
            </div>

            <div className="flex items-end space-x-4 mb-8">
              <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through mb-1">${product.originalPrice.toFixed(2)}</span>
                  <span className="text-red-600 font-bold mb-1">Save {product.discount}%</span>
                </>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Mock Variants */}
            <div className="space-y-6 mb-8">
               <div>
                 <span className="text-sm font-bold text-gray-900 block mb-3">Color: {selectedColor}</span>
                 <div className="flex space-x-3">
                   {['Black', 'White', 'Blue'].map(color => (
                     <button
                       key={color}
                       onClick={() => setSelectedColor(color)}
                       className={`w-10 h-10 rounded-full border-2 ${selectedColor === color ? 'border-gray-900 ring-2 ring-gray-100' : 'border-gray-200'} flex items-center justify-center`}
                       style={{ backgroundColor: color.toLowerCase() }}
                       title={color}
                     />
                   ))}
                 </div>
               </div>
               <div>
                 <span className="text-sm font-bold text-gray-900 block mb-3">Size: {selectedSize}</span>
                 <div className="flex space-x-3">
                   {['S', 'M', 'L', 'XL'].map(size => (
                     <button
                       key={size}
                       onClick={() => setSelectedSize(size)}
                       className={`w-12 h-10 rounded-lg border font-medium transition-colors ${selectedSize === size ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                     >
                       {size}
                     </button>
                   ))}
                 </div>
               </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-gray-300 rounded-lg max-w-[140px]">
                <button
                  className="p-3 text-gray-500 hover:text-gray-900 disabled:opacity-50"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={20} />
                </button>
                <span className="flex-1 text-center font-bold text-lg">{quantity}</span>
                <button
                  className="p-3 text-gray-500 hover:text-gray-900"
                  onClick={() => setQuantity(q => q + 1)}
                >
                  <Plus size={20} />
                </button>
              </div>
              <button
                onClick={() => addToCart(product, quantity, { color: selectedColor, size: selectedSize })}
                className="flex-1 bg-gray-900 text-white font-bold text-lg py-3 rounded-lg shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} /> Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-lg border-2 ${isWishlisted ? 'border-red-100 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200'} transition-colors`}
              >
                <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-100">
               <div className="flex items-center gap-3">
                 <Truck className="text-blue-900" />
                 <span className="text-sm text-gray-600">Free shipping over $150</span>
               </div>
               <div className="flex items-center gap-3">
                 <ShieldCheck className="text-blue-900" />
                 <span className="text-sm text-gray-600">2 Year Warranty</span>
               </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};