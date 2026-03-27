import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-gray-900 mb-8 text-center">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Have a question about your order, sizing, or our products? We're here to help. Reach out to our customer support team.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-wider text-gray-900 mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-gray-100 p-3 rounded-full text-orange-600 mr-4">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-gray-900 mb-1">Phone / WhatsApp</h3>
                    <p className="text-gray-600">+254 712 345 678</p>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9am - 6pm EAT</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-gray-100 p-3 rounded-full text-orange-600 mr-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">support@nairobistreetwear.com</p>
                    <p className="text-sm text-gray-500 mt-1">We aim to reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-gray-100 p-3 rounded-full text-orange-600 mr-4">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-wider text-gray-900 mb-1">Store Location</h3>
                    <p className="text-gray-600">Nairobi CBD, Moi Avenue</p>
                    <p className="text-gray-600">Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 border border-gray-100">
              <h2 className="text-xl font-black uppercase tracking-wider text-gray-900 mb-4">Wholesale & Collabs</h2>
              <p className="text-gray-600 mb-4">
                Interested in stocking our products or collaborating on a project? Drop us an email at:
              </p>
              <a href="mailto:partners@nairobistreetwear.com" className="text-orange-600 font-bold hover:underline">
                partners@nairobistreetwear.com
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black uppercase tracking-wider text-gray-900 mb-6">Send a Message</h2>
            
            {isSubmitted ? (
              <div className="bg-green-50 text-green-800 p-6 rounded-md text-center border border-green-200">
                <h3 className="text-lg font-bold mb-2">Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    required
                    className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white"
                  >
                    <option value="">Select a topic</option>
                    <option value="order">Order Inquiry</option>
                    <option value="returns">Returns & Exchanges</option>
                    <option value="sizing">Sizing Question</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black hover:bg-gray-900 text-white py-4 font-bold uppercase tracking-wider transition-colors flex items-center justify-center"
                >
                  Send Message <Send size={18} className="ml-2" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
