import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const Toast = () => {
  const { toastMessage } = useContext(ShopContext);

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 border border-gray-700">
      <span className="text-sm font-medium">{toastMessage}</span>
    </div>
  );
};

export default Toast;
