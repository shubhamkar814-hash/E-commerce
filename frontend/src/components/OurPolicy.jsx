import React from 'react';
import { RefreshCw, CheckCircle, Headset } from 'lucide-react';

const OurPolicy = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-around gap-8 text-center py-16 text-xs sm:text-sm md:text-base text-gray-700 my-10 border-t border-b border-gray-100 bg-gray-50/50 rounded-2xl">
      <div className="flex flex-col items-center">
        <div className="p-4 bg-white rounded-full shadow-sm mb-3 text-black border border-gray-100">
          <RefreshCw className="w-7 h-7 stroke-[1.5]" />
        </div>
        <p className="font-semibold text-gray-900 text-base">Easy Exchange Policy</p>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">We offer hassle free exchange policy within 7 days</p>
      </div>

      <div className="flex flex-col items-center">
        <div className="p-4 bg-white rounded-full shadow-sm mb-3 text-black border border-gray-100">
          <CheckCircle className="w-7 h-7 stroke-[1.5]" />
        </div>
        <p className="font-semibold text-gray-900 text-base">7 Days Return Policy</p>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">We provide 7 days free return policy for all orders</p>
      </div>

      <div className="flex flex-col items-center">
        <div className="p-4 bg-white rounded-full shadow-sm mb-3 text-black border border-gray-100">
          <Headset className="w-7 h-7 stroke-[1.5]" />
        </div>
        <p className="font-semibold text-gray-900 text-base">Best Customer Support</p>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">We provide 24/7 dedicated customer support team</p>
      </div>
    </div>
  );
};

export default OurPolicy;
