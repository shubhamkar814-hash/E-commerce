import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';

const Hero = () => {
  const { setActiveTab } = useContext(ShopContext);

  return (
    <div className="flex flex-col sm:flex-row border border-gray-200 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-50 to-white my-6 shadow-sm">
      {/* Hero Left Side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-16 px-6 sm:px-12">
        <div className="text-[#414141]">
          <div className="flex items-center gap-2">
            <p className="w-8 sm:w-11 h-[2px] bg-[#414141]"></p>
            <p className="font-semibold text-xs sm:text-sm uppercase tracking-widest text-gray-700">OUR BESTSELLERS</p>
          </div>
          <h1 className="font-prata text-3xl sm:text-5xl lg:text-6xl leading-tight py-3 text-gray-900 font-normal">
            Latest Arrivals
          </h1>
          <div className="flex items-center gap-3 pt-2">
            <button 
              onClick={() => setActiveTab('collection')}
              className="font-semibold text-xs sm:text-sm uppercase tracking-widest hover:text-black transition-colors flex items-center gap-2 group cursor-pointer"
            >
              <span>SHOP NOW</span>
              <p className="w-8 sm:w-11 h-[2px] bg-[#414141] group-hover:w-14 transition-all duration-300"></p>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Right Side */}
      <div className="w-full sm:w-1/2 relative min-h-[300px] sm:min-h-[450px]">
        <img 
          className="w-full h-full object-cover object-top" 
          src={assets.hero_img} 
          alt="Forever Apparel Latest Arrivals Hero" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent sm:hidden"></div>
      </div>
    </div>
  );
};

export default Hero;
