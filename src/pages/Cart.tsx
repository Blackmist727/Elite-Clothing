import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const deliveryCost = cartTotal > 10000 ? 0 : 500;
  const finalTotal = cartTotal + (items.length > 0 ? deliveryCost : 0);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-full shadow-sm mb-6 text-orange-600">
          <ShoppingBag size={64} />
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 text-gray-900">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Looks like you haven't added anything to your cart yet. Discover our latest streetwear drops.
        </p>
        <Link
          to="/shop"
          className="bg-orange-600 text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-orange-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black uppercase tracking-tighter text-gray-900 mb-8">
          Shopping Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white shadow-sm border border-gray-100 overflow-hidden">
              {/* Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-gray-100 bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {/* Items */}
              <ul className="divide-y divide-gray-100">
                {items.map((item) => (
                  <li key={`${item.product.id}-${item.size}-${item.color}`} className="p-6">
                    <div className="flex flex-col md:grid md:grid-cols-12 md:gap-4 md:items-center">
                      {/* Product Info */}
                      <div className="col-span-6 flex items-start space-x-4 mb-4 md:mb-0">
                        <Link to={`/product/${item.product.id}`} className="shrink-0 w-24 h-32 bg-gray-100 overflow-hidden">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link to={`/product/${item.product.id}`}>
                            <h3 className="text-sm font-bold uppercase tracking-wide text-gray-900 hover:text-orange-600 transition-colors line-clamp-2 mb-1">
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                            Color: <span className="font-medium text-gray-900">{item.color}</span>
                          </p>
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
                            Size: <span className="font-medium text-gray-900">{item.size}</span>
                          </p>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                            className="text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-800 flex items-center transition-colors"
                          >
                            <Trash2 size={14} className="mr-1" /> Remove
                          </button>
                        </div>
                      </div>

                      {/* Price (Mobile & Desktop) */}
                      <div className="col-span-2 flex justify-between md:justify-center items-center mb-4 md:mb-0">
                        <span className="md:hidden text-xs font-bold uppercase tracking-wider text-gray-500">Price:</span>
                        <span className="text-sm font-medium text-gray-900">
                          KSh {item.product.price.toLocaleString()}
                        </span>
                      </div>

                      {/* Quantity */}
                      <div className="col-span-2 flex justify-between md:justify-center items-center mb-4 md:mb-0">
                        <span className="md:hidden text-xs font-bold uppercase tracking-wider text-gray-500">Qty:</span>
                        <div className="flex items-center border border-gray-300 w-24">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                            className="px-2 py-1 text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                            className="px-2 py-1 text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Total */}
                      <div className="col-span-2 flex justify-between md:justify-end items-center">
                        <span className="md:hidden text-xs font-bold uppercase tracking-wider text-gray-500">Total:</span>
                        <span className="text-sm font-bold text-gray-900">
                          KSh {(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-lg font-black uppercase tracking-wider text-gray-900 mb-6 border-b border-gray-100 pb-4">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({items.length} items)</span>
                  <span className="font-medium text-gray-900">KSh {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-medium text-gray-900">
                    {deliveryCost === 0 ? (
                      <span className="text-green-600 uppercase font-bold tracking-wider text-xs">Free</span>
                    ) : (
                      `KSh ${deliveryCost.toLocaleString()}`
                    )}
                  </span>
                </div>
                {deliveryCost > 0 && (
                  <p className="text-xs text-orange-600 font-medium italic">
                    Add KSh {(10000 - cartTotal).toLocaleString()} more for free delivery!
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-4 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-base font-bold uppercase tracking-wider text-gray-900">Total</span>
                  <span className="text-2xl font-black text-gray-900">
                    KSh {finalTotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">Including VAT</p>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 font-bold uppercase tracking-wider transition-colors flex items-center justify-center shadow-md hover:shadow-lg"
              >
                Proceed to Checkout <ArrowRight size={18} className="ml-2" />
              </button>

              <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-gray-500 uppercase tracking-wider font-semibold">
                <span>Secure Checkout</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span>M-Pesa Accepted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
