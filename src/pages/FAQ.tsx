import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'How long does delivery take?',
    answer: 'Delivery within Nairobi takes 24 hours. For other parts of Kenya, expect your order within 48-72 hours via our trusted courier partners.',
    category: 'Delivery'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept M-Pesa (Paybill), Visa, Mastercard, and Cash on Delivery (for Nairobi residents only). All online payments are securely processed.',
    category: 'Payment'
  },
  {
    question: 'Can I return or exchange an item?',
    answer: 'Yes! We offer a 7-day return policy. Items must be unworn, unwashed, and have original tags attached. Please contact support to initiate a return.',
    category: 'Returns'
  },
  {
    question: 'How do I know my size?',
    answer: 'We provide a detailed size guide on every product page. If you are between sizes, we generally recommend sizing up for a more comfortable, streetwear fit.',
    category: 'Sizing'
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Currently, we only ship within Kenya. We are working on expanding our delivery network to the rest of East Africa soon.',
    category: 'Delivery'
  },
  {
    question: 'Are your products authentic?',
    answer: 'Absolutely. All our products are designed in-house and manufactured using premium materials to ensure the highest quality.',
    category: 'Product'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFaqs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(f => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-gray-900 mb-8 text-center">
          Frequently Asked Questions
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Find answers to common questions about delivery, returns, sizing, and more.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                activeCategory === cat
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-gray-900 pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-orange-600 shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-gray-400 shrink-0" size={20} />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-white p-8 border border-gray-200">
          <h2 className="text-xl font-black uppercase tracking-wider text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-6">We're here to help. Contact our customer support team.</p>
          <a href="/contact" className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 font-bold uppercase tracking-wider transition-colors">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
