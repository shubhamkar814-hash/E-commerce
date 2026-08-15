import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const ProductItem = ({ id, image, name, price }) => {
  const { currency, navigateToProduct } = useContext(ShopContext);

  return (
    <div 
      onClick={() => navigateToProduct(id)}
      className="text-gray-700 cursor-pointer group bg-white rounded-lg p-2 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-gray-100"
    >
      <div className="overflow-hidden rounded-md bg-gray-100 aspect-square flex items-center justify-center relative">
        <img 
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" 
          src={Array.isArray(image) ? image[0] : image} 
          alt={name} 
          loading="lazy"
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs font-semibold px-2 py-1 rounded">
          Quick View
        </div>
      </div>
      <p className="pt-3 pb-1 text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-black">{name}</p>
      <p className="text-sm font-bold text-gray-900">{currency}{price}</p>
    </div>
  );
};

export default ProductItem;
