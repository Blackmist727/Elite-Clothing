import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const Home = () => {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000"
            alt="Streetwear Fashion"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-orange-600/90 text-white text-xs font-bold uppercase tracking-widest mb-6">
              New Drops - Up to 30% Off
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-tight">
              Define Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Street Style
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
              Affordable streetwear with premium quality. Fast delivery within Kenya. Trendy outfits updated weekly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/shop"
                className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-none font-bold uppercase tracking-wider transition-all hover:scale-105 flex items-center justify-center"
              >
                Shop Now <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                to="/shop?category=Men"
                className="w-full sm:w-auto bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-none font-bold uppercase tracking-wider transition-all hover:scale-105 flex items-center justify-center"
              >
                Men's Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges - Mobile Optimized */}
      <section className="bg-gray-50 py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center space-x-3">
              <Truck className="text-orange-600" size={24} />
              <span className="font-semibold uppercase tracking-wide text-sm">Fast Delivery in Kenya</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <ShieldCheck className="text-orange-600" size={24} />
              <span className="font-semibold uppercase tracking-wide text-sm">Secure M-Pesa Payments</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <RotateCcw className="text-orange-600" size={24} />
              <span className="font-semibold uppercase tracking-wide text-sm">7-Day Easy Returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Shop by Category</h2>
          <Link to="/shop" className="text-sm font-bold uppercase tracking-wider text-orange-600 hover:text-orange-700 flex items-center">
            View All <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Men', image: 'https://images.unsplash.com/photo-1516826957135-700ede19c6ce?auto=format&fit=crop&q=80&w=800' },
            { name: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800' },
            { name: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800' },
            { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800' },
          ].map((category) => (
            <Link
              key={category.name}
              to={`/shop?category=${category.name}`}
              className="group relative h-80 overflow-hidden bg-gray-100"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-2xl font-black uppercase tracking-widest">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Trending Now</h2>
            <Link to="/shop" className="text-sm font-bold uppercase tracking-wider text-orange-600 hover:text-orange-700 flex items-center">
              Shop All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-y-12 lg:gap-x-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-black overflow-hidden flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 p-12 md:p-20 z-10">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
                The Essentials <br />
                <span className="text-orange-500">Collection</span>
              </h2>
              <p className="text-gray-400 mb-8 max-w-md">
                Upgrade your daily rotation with our premium basics. Designed for comfort, built for the streets.
              </p>
              <Link
                to="/shop"
                className="inline-block bg-white text-black px-8 py-4 font-bold uppercase tracking-wider hover:bg-orange-600 hover:text-white transition-colors"
              >
                Explore Collection
              </Link>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-auto absolute md:relative inset-0 md:inset-auto opacity-40 md:opacity-100">
              <img
                src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000"
                alt="Essentials Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-center mb-16">
            What Our Customers Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Brian K.', text: 'The quality of the oversized hoodie is insane for the price. Fast delivery to Nairobi too!', rating: 5 },
              { name: 'Sarah M.', text: 'Absolutely love the cargo pants. They fit perfectly and the material feels premium.', rating: 5 },
              { name: 'David O.', text: 'Great customer service and the sneakers look even better in person. Will buy again.', rating: 4 },
            ].map((review, idx) => (
              <div key={idx} className="bg-white p-8 shadow-sm border border-gray-100">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < review.rating ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                <p className="font-bold uppercase tracking-wider text-sm">{review.name}</p>
                <div className="flex items-center mt-2 text-xs text-green-600 font-semibold uppercase">
                  <ShieldCheck size={14} className="mr-1" /> Verified Buyer
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Exit Intent style section */}
      <section className="py-24 bg-orange-600 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">
            Join the Club
          </h2>
          <p className="text-orange-100 text-lg mb-10">
            Sign up for exclusive drops, early access to sales, and 10% off your first order.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-6 py-4 w-full sm:flex-1 focus:outline-none text-gray-900 font-medium"
              required
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-gray-900 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
