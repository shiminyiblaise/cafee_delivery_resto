import React from 'react';
import { Product } from '@/data/products';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="bg-[#1e7e34] p-4 relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover rounded transition-transform duration-300 group-hover:scale-110" 
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 text-gray-800">{product.name}</h3>
        <p className="text-[#1e7e34] font-bold text-xl mb-3">₱{product.price.toFixed(2)}</p>
        <button 
          onClick={() => onAddToCart(product)} 
          className="w-full bg-[#1e7e34] text-white py-2 rounded flex items-center justify-center gap-2 hover:bg-[#166028] transition-colors duration-200 active:scale-95"
        >
          <ShoppingCart size={18} />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};
