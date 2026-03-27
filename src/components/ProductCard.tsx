import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative flex flex-col bg-white overflow-hidden">
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.isNew && (
          <div className="absolute top-4 left-4 bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1">
            New
          </div>
        )}
        {product.originalPrice && (
          <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1">
            Sale
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
          <span className="bg-white text-black font-semibold uppercase tracking-wider text-sm px-6 py-3 hover:bg-orange-600 hover:text-white transition-colors w-full text-center">
            Quick View
          </span>
        </div>
      </Link>
      
      <div className="pt-4 pb-2 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wide hover:text-orange-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center space-x-1 text-xs text-gray-500 ml-2 shrink-0">
            <Star size={12} className="fill-orange-400 text-orange-400" />
            <span>{product.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 mt-auto">
          <span className="text-sm font-bold text-gray-900">
            KSh {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through">
              KSh {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
