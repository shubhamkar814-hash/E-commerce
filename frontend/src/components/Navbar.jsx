import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Search, User, ShoppingBag, Menu, X, ChevronRight, ShieldCheck } from 'lucide-react';

const Navbar = () => {
  const [visibleMenu, setVisibleMenu] = useState(false);
  const { setShowSearch, getCartCount, activeTab, setActiveTab } = useContext(ShopContext);

  const navItems = [
    { name: 'HOME', key: 'home' },
    { name: 'COLLECTION', key: 'collection' },
    { name: 'ABOUT', key: 'about' },
    { name: 'CONTACT', key: 'contact' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all">
      <div className="container-custom flex items-center justify-between py-4 font-medium">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="cursor-pointer flex items-center gap-1 group"
        >
          <span className="font-prata text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 group-hover:text-black transition-colors">
            FOREVER<span className="text-red-500">.</span>
          </span>
        </div>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-8 text-sm text-gray-700 tracking-wide font-medium">
          {navItems.map((item) => (
            <li key={item.key}>
              <button 
                onClick={() => setActiveTab(item.key)}
                className={`py-1 transition-colors uppercase hover:text-black ${
                  activeTab === item.key ? 'text-black font-semibold border-b-2 border-black' : ''
                }`}
              >
                {item.name}
              </button>
            </li>
          ))}
          <li>
            <button 
              onClick={() => setActiveTab('admin')}
              className={`px-3 py-1 rounded-full border text-xs font-semibold uppercase flex items-center gap-1.5 transition-all ${
                activeTab === 'admin' 
                  ? 'bg-black text-white border-black shadow-sm' 
                  : 'border-gray-300 text-gray-700 hover:border-black hover:text-black'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Panel
            </button>
          </li>
        </ul>

        {/* Right Icon Actions */}
        <div className="flex items-center gap-5 sm:gap-6">
          {/* Search trigger button */}
          <button 
            onClick={() => {
              setShowSearch(true);
              if (activeTab !== 'collection') setActiveTab('collection');
            }} 
            className="p-1 text-gray-600 hover:text-black transition-colors"
            title="Search Products"
          >
            <Search className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* User Profile Dropdown */}
          <div className="group relative">
            <button className="p-1 text-gray-600 hover:text-black transition-colors flex items-center">
              <User className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-3 z-50">
              <div className="flex flex-col gap-1 w-44 py-3 px-4 bg-white text-gray-700 rounded-xl shadow-xl border border-gray-100 animate-slide-down">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider pb-1 border-b border-gray-100">Account</p>
                <button 
                  onClick={() => setActiveTab('orders')} 
                  className="cursor-pointer text-left py-1.5 hover:text-black hover:font-semibold text-sm transition-colors"
                >
                  My Orders
                </button>
                <button 
                  onClick={() => setActiveTab('admin')} 
                  className="cursor-pointer text-left py-1.5 hover:text-black hover:font-semibold text-sm transition-colors"
                >
                  Admin Portal
                </button>
                <button 
                  onClick={() => alert("Logged out successfully!")} 
                  className="cursor-pointer text-left py-1.5 text-red-500 hover:font-semibold text-sm transition-colors border-t border-gray-50 mt-1 pt-2"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Cart Icon & Badge */}
          <button 
            onClick={() => setActiveTab('cart')} 
            className="relative p-1 text-gray-600 hover:text-black transition-colors"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="absolute -top-1 -right-1.5 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
              {getCartCount()}
            </span>
          </button>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setVisibleMenu(true)} 
            className="md:hidden p-1 text-gray-600 hover:text-black"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        <div className={`fixed top-0 right-0 bottom-0 overflow-hidden bg-white z-50 transition-all duration-300 shadow-2xl ${
          visibleMenu ? 'w-full sm:w-80' : 'w-0'
        }`}>
          <div className="flex flex-col text-gray-700 h-full">
            <div 
              onClick={() => setVisibleMenu(false)} 
              className="flex items-center gap-2 p-4 cursor-pointer border-b border-gray-100 hover:bg-gray-50"
            >
              <X className="w-5 h-5 text-gray-500" />
              <p className="text-sm font-semibold uppercase tracking-wider">Close Menu</p>
            </div>
            
            <div className="flex flex-col p-4 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveTab(item.key);
                    setVisibleMenu(false);
                  }}
                  className={`py-3 px-4 text-left font-medium text-base rounded-lg flex items-center justify-between transition-colors ${
                    activeTab === item.key ? 'bg-black text-white font-semibold' : 'hover:bg-gray-100'
                  }`}
                >
                  {item.name}
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}

              <button
                onClick={() => {
                  setActiveTab('admin');
                  setVisibleMenu(false);
                }}
                className={`py-3 px-4 text-left font-semibold text-base rounded-lg flex items-center justify-between transition-colors mt-4 border ${
                  activeTab === 'admin' ? 'bg-black text-white' : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
                }`}
              >
                ADMIN DASHBOARD
                <ShieldCheck className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
