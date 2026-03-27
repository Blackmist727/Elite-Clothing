import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { products, Product } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown, X } from 'lucide-react';

const Shop = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'All';
  const initialSort = queryParams.get('sort') || 'popular';

  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState(initialSort);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ['All', 'Men', 'Women', 'Shoes', 'Accessories'];
  const sortOptions = [
    { value: 'popular', label: 'Popularity' },
    { value: 'new', label: 'New Arrivals' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
  ];

  useEffect(() => {
    let result = [...products];

    // Filter by category
    if (category !== 'All') {
      result = result.filter((p) => p.category === category);
    }

    // Sort
    switch (sort) {
      case 'new':
        result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
      default:
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    setFilteredProducts(result);

    // Update URL
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (sort !== 'popular') params.set('sort', sort);
    navigate({ search: params.toString() }, { replace: true });
  }, [category, sort, navigate]);

  return (
    <div className="min-h-screen bg-white pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter text-gray-900 mb-2">
              {category === 'All' ? 'All Products' : category}
            </h1>
            <p className="text-gray-500 text-sm">Showing {filteredProducts.length} results</p>
          </div>

          <div className="flex items-center space-x-4 mt-6 md:mt-0">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="md:hidden flex items-center space-x-2 text-sm font-bold uppercase tracking-wider border border-gray-300 px-4 py-2 hover:border-black transition-colors"
            >
              <Filter size={16} />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider border border-gray-300 px-4 py-2 hover:border-black transition-colors bg-white">
                <span>Sort By: {sortOptions.find(o => o.value === sort)?.label}</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSort(option.value)}
                    className={`block w-full text-left px-4 py-3 text-sm uppercase tracking-wider hover:bg-gray-50 ${
                      sort === option.value ? 'font-bold text-orange-600' : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`md:w-64 flex-shrink-0 ${
              isFilterOpen ? 'block' : 'hidden md:block'
            }`}
          >
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-200 pb-2 flex justify-between items-center">
                  Categories
                  {isFilterOpen && (
                    <button onClick={() => setIsFilterOpen(false)} className="md:hidden">
                      <X size={16} />
                    </button>
                  )}
                </h3>
                <ul className="space-y-3">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => {
                          setCategory(cat);
                          setIsFilterOpen(false);
                        }}
                        className={`text-sm uppercase tracking-wide transition-colors ${
                          category === cat
                            ? 'font-bold text-orange-600'
                            : 'text-gray-600 hover:text-black'
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Filter (Visual only for demo) */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">
                  Price Range
                </h3>
                <div className="space-y-3">
                  {['Under KSh 2,000', 'KSh 2,000 - 5,000', 'Over KSh 5,000'].map((range) => (
                    <label key={range} className="flex items-center space-x-3 cursor-pointer">
                      <input type="checkbox" className="form-checkbox h-4 w-4 text-orange-600 border-gray-300 rounded-sm focus:ring-orange-500" />
                      <span className="text-sm text-gray-600">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size Filter (Visual only for demo) */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">
                  Size
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      key={size}
                      className="border border-gray-300 py-2 text-xs font-medium uppercase hover:border-black hover:bg-gray-50 transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-y-12 lg:gap-x-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters or search criteria.</p>
                <button
                  onClick={() => {
                    setCategory('All');
                    setSort('popular');
                  }}
                  className="mt-6 inline-block bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
