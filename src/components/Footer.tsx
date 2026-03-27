import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 border-b border-gray-800 pb-16">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-gray-800 p-4 rounded-full text-orange-500">
              <Truck size={32} />
            </div>
            <h3 className="text-white font-semibold uppercase tracking-wider">Fast Delivery</h3>
            <p className="text-sm text-gray-400">Nationwide delivery within 24-48 hours.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-gray-800 p-4 rounded-full text-orange-500">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-white font-semibold uppercase tracking-wider">Secure Payment</h3>
            <p className="text-sm text-gray-400">Pay securely via M-Pesa or Card.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-gray-800 p-4 rounded-full text-orange-500">
              <RotateCcw size={32} />
            </div>
            <h3 className="text-white font-semibold uppercase tracking-wider">Easy Returns</h3>
            <p className="text-sm text-gray-400">7-day return policy for peace of mind.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-black tracking-tighter uppercase text-white">
              Nairobi<span className="text-orange-500">.</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Affordable streetwear with premium quality. We bring the latest trends directly to you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6">Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop?category=Men" className="hover:text-orange-500 transition-colors">Men's Collection</Link></li>
              <li><Link to="/shop?category=Women" className="hover:text-orange-500 transition-colors">Women's Collection</Link></li>
              <li><Link to="/shop?category=Shoes" className="hover:text-orange-500 transition-colors">Footwear</Link></li>
              <li><Link to="/shop?category=Accessories" className="hover:text-orange-500 transition-colors">Accessories</Link></li>
              <li><Link to="/shop?sort=new" className="hover:text-orange-500 transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6">Help</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/faq" className="hover:text-orange-500 transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-orange-500 transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="/returns" className="hover:text-orange-500 transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
              <li><Link to="/size-guide" className="hover:text-orange-500 transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-medium px-4 py-2 rounded-md transition-colors uppercase tracking-wider text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Nairobi Streetwear. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
