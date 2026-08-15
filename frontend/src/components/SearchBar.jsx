import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Search, X } from 'lucide-react';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch, activeTab } = useContext(ShopContext);

  if (!showSearch) return null;

  return (
    <div className="border-t border-b bg-gray-50 text-center py-4 px-4 transition-all duration-300 animate-slide-down">
      <div className="inline-flex items-center justify-between border border-gray-300 px-5 py-2 rounded-full w-full sm:w-1/2 max-w-xl bg-white shadow-sm hover:border-gray-400">
        <input 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          className="flex-1 outline-none bg-inherit text-sm text-gray-700 placeholder-gray-400" 
          type="text" 
          placeholder="Search stylish outfits, tops, jackets, pants..." 
          autoFocus
        />
        <Search className="w-4 h-4 text-gray-500 ml-2" />
      </div>
      <button 
        onClick={() => setShowSearch(false)}
        className="inline-block ml-3 align-middle text-gray-500 hover:text-black transition-colors p-1"
        title="Close Search"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

export default SearchBar;
