import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
import { ChevronRight, Filter, SlidersHorizontal } from 'lucide-react';

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setCategory(prev => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    setFilterProducts(productsCopy);
  };

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)));
        break;

      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)));
        break;

      default:
        applyFilter();
        break;
    }
  };

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-6 animate-fade-in">
      {/* Filter Options Sidebar */}
      <div className="min-w-60">
        <p 
          onClick={() => setShowFilter(!showFilter)} 
          className="my-2 text-xl font-semibold flex items-center gap-2 cursor-pointer text-gray-900"
        >
          <SlidersHorizontal className="w-5 h-5 text-gray-700" />
          FILTERS
          <ChevronRight className={`w-4 h-4 sm:hidden transition-transform duration-300 ${showFilter ? 'rotate-90' : ''}`} />
        </p>

        {/* Category Filter */}
        <div className={`border border-gray-200 rounded-xl p-5 mt-4 bg-gray-50/50 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-bold text-gray-800 uppercase tracking-wider">CATEGORIES</p>
          <div className="flex flex-col gap-2.5 text-sm font-medium text-gray-700">
            {['Men', 'Women', 'Kids'].map((cat) => (
              <label key={cat} className="flex gap-2.5 items-center cursor-pointer hover:text-black">
                <input 
                  className="w-4 h-4 rounded accent-black cursor-pointer" 
                  type="checkbox" 
                  value={cat} 
                  onChange={toggleCategory} 
                /> 
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-200 rounded-xl p-5 my-5 bg-gray-50/50 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-bold text-gray-800 uppercase tracking-wider">TYPE</p>
          <div className="flex flex-col gap-2.5 text-sm font-medium text-gray-700">
            {['Topwear', 'Bottomwear', 'Winterwear'].map((sub) => (
              <label key={sub} className="flex gap-2.5 items-center cursor-pointer hover:text-black">
                <input 
                  className="w-4 h-4 rounded accent-black cursor-pointer" 
                  type="checkbox" 
                  value={sub} 
                  onChange={toggleSubCategory} 
                /> 
                {sub}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side Product Grid */}
      <div className="flex-1">
        <div className="flex justify-between items-center text-base sm:text-2xl mb-4">
          <Title text1={'ALL'} text2={'COLLECTIONS'} />

          {/* Product Sort Dropdown */}
          <select 
            onChange={(e) => setSortType(e.target.value)} 
            className="border-2 border-gray-200 text-sm font-medium px-3 py-2 rounded-lg bg-white outline-none focus:border-black cursor-pointer text-gray-800 shadow-sm"
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Map Products */}
        {filterProducts.length === 0 ? (
          <div className="py-20 text-center text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200 my-6">
            <p className="text-lg font-medium">No clothing items match your active filters.</p>
            <p className="text-sm mt-1">Try resetting category or search criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
            {filterProducts.map((item) => (
              <ProductItem 
                key={item._id} 
                id={item._id} 
                image={item.image} 
                name={item.name} 
                price={item.price} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
