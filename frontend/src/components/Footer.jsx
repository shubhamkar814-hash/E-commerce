import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const Footer = () => {
  const { setActiveTab } = useContext(ShopContext);

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-20">
      <div className="container-custom grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-12 text-sm text-gray-600">
        <div>
          <span 
            onClick={() => setActiveTab('home')} 
            className="cursor-pointer font-prata text-2xl font-bold tracking-tight text-gray-900 block mb-4"
          >
            FOREVER<span className="text-red-500">.</span>
          </span>
          <p className="w-full md:w-2/3 text-gray-500 leading-relaxed text-sm">
            Forever is an international fashion brand dedicated to providing high-quality, modern, and affordable clothing for men, women, and kids. Inspired by minimalist elegance and everyday comfort.
          </p>
        </div>

        <div>
          <p className="text-base font-semibold text-gray-900 mb-4 tracking-wider">COMPANY</p>
          <ul className="flex flex-col gap-2.5">
            <li>
              <button onClick={() => setActiveTab('home')} className="hover:text-black transition-colors">Home</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('collection')} className="hover:text-black transition-colors">Collection</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('about')} className="hover:text-black transition-colors">About Us</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('contact')} className="hover:text-black transition-colors">Contact Us</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('admin')} className="hover:text-black transition-colors">Admin Dashboard</button>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-base font-semibold text-gray-900 mb-4 tracking-wider">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2.5">
            <li className="hover:text-black transition-colors">+1-212-456-7890</li>
            <li className="hover:text-black transition-colors">contact@forever.com</li>
            <li className="hover:text-black transition-colors">Instagram @forever_official</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-gray-100">
        <p className="text-xs text-center text-gray-400">
          Copyright 2026 @ forever.com - All Rights Reserved. (GreatStack E-Commerce Inspired)
        </p>
      </div>
    </footer>
  );
};

export default Footer;
