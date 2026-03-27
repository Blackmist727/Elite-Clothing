import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle, Lock, Smartphone, CreditCard, Truck } from 'lucide-react';

const Checkout = () => {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'mpesa',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const deliveryCost = cartTotal > 10000 ? 0 : 500;
  const finalTotal = cartTotal + (items.length > 0 ? deliveryCost : 0);

  if (items.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-12 rounded-lg shadow-sm text-center max-w-lg w-full">
          <div className="flex justify-center mb-6">
            <CheckCircle size={64} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-gray-900 mb-4">
            Order Confirmed!
          </h2>
          <p className="text-gray-600 mb-8">
            Thank you for shopping with Nairobi Streetwear. Your order #{Math.floor(Math.random() * 1000000)} has been placed successfully.
            We've sent a confirmation email to {formData.email}.
          </p>
          {formData.paymentMethod === 'mpesa' && (
            <div className="bg-green-50 border border-green-200 p-4 rounded-md mb-8 text-left">
              <h3 className="font-bold text-green-800 uppercase tracking-wider text-sm mb-2">M-Pesa Payment Instructions</h3>
              <p className="text-sm text-green-700 mb-2">Please complete your payment to process the order:</p>
              <ol className="list-decimal list-inside text-sm text-green-700 space-y-1">
                <li>Go to M-Pesa menu</li>
                <li>Select Lipa na M-Pesa</li>
                <li>Select Paybill</li>
                <li>Enter Business No: <strong>123456</strong></li>
                <li>Enter Account No: <strong>{formData.phone}</strong></li>
                <li>Enter Amount: <strong>KSh {finalTotal.toLocaleString()}</strong></li>
              </ol>
            </div>
          )}
          <Link
            to="/shop"
            className="inline-block bg-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-gray-900 transition-colors w-full"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center mb-10">
          <Lock size={20} className="text-gray-400 mr-2" />
          <h1 className="text-2xl font-black uppercase tracking-tighter text-gray-900">
            Secure Checkout
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Checkout Form */}
          <div className="w-full lg:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Info */}
              <div className="bg-white p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 mb-6 border-b border-gray-100 pb-4">
                  1. Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Phone Number (M-Pesa Number)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="e.g. 0712345678"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 mb-6 border-b border-gray-100 pb-4">
                  2. Delivery Address
                </h2>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="address" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Street Address / Building / Estate
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      City / Town
                    </label>
                    <select
                      id="city"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white"
                    >
                      <option value="">Select a city</option>
                      <option value="Nairobi">Nairobi</option>
                      <option value="Mombasa">Mombasa</option>
                      <option value="Kisumu">Kisumu</option>
                      <option value="Nakuru">Nakuru</option>
                      <option value="Eldoret">Eldoret</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 mb-6 border-b border-gray-100 pb-4">
                  3. Payment Method
                </h2>
                <div className="space-y-4">
                  <label className={`flex items-center p-4 border cursor-pointer transition-colors ${formData.paymentMethod === 'mpesa' ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="mpesa"
                      checked={formData.paymentMethod === 'mpesa'}
                      onChange={handleChange}
                      className="h-4 w-4 text-green-600 focus:ring-green-500"
                    />
                    <div className="ml-4 flex items-center">
                      <Smartphone className={`mr-2 ${formData.paymentMethod === 'mpesa' ? 'text-green-600' : 'text-gray-400'}`} size={24} />
                      <div>
                        <span className="block text-sm font-bold uppercase tracking-wider text-gray-900">M-Pesa</span>
                        <span className="block text-xs text-gray-500 mt-1">Pay via M-Pesa Paybill after placing order</span>
                      </div>
                    </div>
                  </label>

                  <label className={`flex items-center p-4 border cursor-pointer transition-colors ${formData.paymentMethod === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-gray-400'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleChange}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500"
                    />
                    <div className="ml-4 flex items-center">
                      <CreditCard className={`mr-2 ${formData.paymentMethod === 'card' ? 'text-orange-600' : 'text-gray-400'}`} size={24} />
                      <div>
                        <span className="block text-sm font-bold uppercase tracking-wider text-gray-900">Credit / Debit Card</span>
                        <span className="block text-xs text-gray-500 mt-1">Secure online payment via Stripe</span>
                      </div>
                    </div>
                  </label>

                  <label className={`flex items-center p-4 border cursor-pointer transition-colors ${formData.paymentMethod === 'cod' ? 'border-black bg-gray-50' : 'border-gray-300 hover:border-gray-400'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleChange}
                      className="h-4 w-4 text-black focus:ring-black"
                    />
                    <div className="ml-4 flex items-center">
                      <Truck className={`mr-2 ${formData.paymentMethod === 'cod' ? 'text-black' : 'text-gray-400'}`} size={24} />
                      <div>
                        <span className="block text-sm font-bold uppercase tracking-wider text-gray-900">Cash on Delivery</span>
                        <span className="block text-xs text-gray-500 mt-1">Pay when you receive your order (Nairobi only)</span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-5 font-black uppercase tracking-widest text-lg transition-all flex items-center justify-center shadow-lg ${
                  isSubmitting
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-orange-600 hover:bg-orange-700 text-white hover:shadow-xl hover:-translate-y-1'
                }`}
              >
                {isSubmitting ? 'Processing...' : `Place Order • KSh ${finalTotal.toLocaleString()}`}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 mb-6 border-b border-gray-100 pb-4">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex items-start space-x-4">
                    <div className="relative w-16 h-20 bg-gray-100 shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold uppercase tracking-wide text-gray-900 line-clamp-2 mb-1">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">
                        {item.color} / {item.size}
                      </p>
                      <p className="text-xs font-medium text-gray-900">
                        KSh {(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm border-t border-gray-100 pt-4 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">KSh {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-medium text-gray-900">
                    {deliveryCost === 0 ? 'Free' : `KSh ${deliveryCost.toLocaleString()}`}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between items-end">
                  <span className="text-base font-bold uppercase tracking-wider text-gray-900">Total</span>
                  <span className="text-2xl font-black text-gray-900">
                    KSh {finalTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
