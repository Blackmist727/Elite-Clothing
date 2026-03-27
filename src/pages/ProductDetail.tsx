import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, Truck, ShieldCheck, RotateCcw, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find((p) => p.id === id);
  const relatedProducts = products.filter((p) => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || '');
      setCurrentImageIndex(0);
      setQuantity(1);
      setIsAdded(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Product Not Found</h2>
        <p className="text-gray-500 mb-8 text-center">The item you're looking for doesn't exist or has been removed.</p>
        <Link to="/shop" className="bg-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-gray-900 transition-colors">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }

    addToCart({
      product,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-white pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-black transition-colors uppercase tracking-wider text-xs font-semibold">Home</Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight size={14} className="mx-1" />
                <Link to={`/shop?category=${product.category}`} className="hover:text-black transition-colors uppercase tracking-wider text-xs font-semibold">
                  {product.category}
                </Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <ChevronRight size={14} className="mx-1" />
                <span className="text-gray-900 uppercase tracking-wider text-xs font-bold line-clamp-1">{product.name}</span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden group">
              <img
                src={product.images[currentImageIndex]}
                alt={`${product.name} - View ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Image Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Badges */}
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
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`aspect-square bg-gray-100 overflow-hidden border-2 transition-colors ${
                      currentImageIndex === idx ? 'border-black' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-gray-900 mb-2">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600 font-medium">{product.rating} ({product.reviews} reviews)</span>
                </div>
              </div>

              <div className="flex items-baseline space-x-3 mb-6">
                <span className="text-2xl font-bold text-gray-900">
                  KSh {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-500 line-through">
                    KSh {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">
                {product.description}
              </p>
            </div>

            <div className="space-y-8 border-t border-gray-200 pt-8 mb-8">
              {/* Color Selection */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Color</h3>
                  <span className="text-sm text-gray-500">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-sm font-medium uppercase tracking-wider border transition-all ${
                        selectedColor === color
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Size</h3>
                  <button className="text-sm text-gray-500 underline hover:text-black transition-colors">Size Guide</button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-sm font-medium uppercase tracking-wider border transition-all ${
                        selectedSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center border border-gray-300 w-32">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-3 text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                  >
                    +
                  </button>
                </div>
                <p className="text-xs text-orange-600 mt-2 font-medium uppercase tracking-wider">
                  {product.stock <= 5 ? `Only ${product.stock} left in stock - order soon!` : 'In Stock'}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 mb-10">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`w-full py-4 font-bold uppercase tracking-wider transition-all flex items-center justify-center ${
                  isAdded
                    ? 'bg-green-600 text-white'
                    : product.stock === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-orange-600 hover:bg-orange-700 text-white hover:shadow-lg'
                }`}
              >
                {isAdded ? (
                  <><Check size={20} className="mr-2" /> Added to Cart</>
                ) : product.stock === 0 ? (
                  'Out of Stock'
                ) : (
                  'Add to Cart'
                )}
              </button>
              
              <button
                onClick={() => {
                  handleAddToCart();
                  if (product.stock > 0) navigate('/checkout');
                }}
                disabled={product.stock === 0}
                className="w-full py-4 font-bold uppercase tracking-wider border-2 border-black text-black hover:bg-black hover:text-white transition-colors"
              >
                Buy it Now
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-200 pt-8">
              <div className="flex flex-col items-center text-center space-y-2">
                <Truck className="text-gray-400" size={24} />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-900">Fast Delivery</span>
                <span className="text-xs text-gray-500">Within Kenya</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <ShieldCheck className="text-gray-400" size={24} />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-900">Secure Payment</span>
                <span className="text-xs text-gray-500">M-Pesa / Card</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <RotateCcw className="text-gray-400" size={24} />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-900">Easy Returns</span>
                <span className="text-xs text-gray-500">7-Day Policy</span>
              </div>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-gray-200 pt-16">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-center mb-10">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-y-12 lg:gap-x-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
