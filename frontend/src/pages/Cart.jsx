import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, setActiveTab } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item]
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  return (
    <div className="pt-8 border-t border-gray-100 animate-fade-in">
      <div className="text-2xl mb-6">
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      {cartData.length === 0 ? (
        <div className="py-20 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200 my-6">
          <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-lg font-semibold text-gray-800">Your shopping cart is empty</p>
          <p className="text-sm text-gray-500 mt-1 mb-6">Looks like you haven't added any clothing items yet.</p>
          <button 
            onClick={() => setActiveTab('collection')}
            className="bg-black text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-md"
          >
            EXPLORE COLLECTION
          </button>
        </div>
      ) : (
        <div>
          <div className="flex flex-col gap-4">
            {cartData.map((item, index) => {
              const productData = products.find((product) => product._id === item._id);

              if (!productData) return null;

              return (
                <div 
                  key={index} 
                  className="py-4 px-4 sm:px-6 border border-gray-100 rounded-xl bg-white shadow-sm flex items-center justify-between gap-4 hover:border-gray-200 transition-all"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <img 
                      className="w-16 sm:w-20 aspect-square object-cover rounded-lg bg-gray-100" 
                      src={Array.isArray(productData.image) ? productData.image[0] : productData.image} 
                      alt={productData.name} 
                    />
                    <div>
                      <p className="text-xs sm:text-base font-semibold text-gray-900 line-clamp-1">{productData.name}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-700">
                        <p className="font-bold text-gray-900">{currency}{productData.price}</p>
                        <p className="px-2.5 py-0.5 border border-gray-200 rounded bg-gray-50 font-bold text-xs">
                          {item.size}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-8">
                    <input 
                      onChange={(e) => e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id, item.size, Number(e.target.value))} 
                      className="border border-gray-300 rounded-lg w-12 sm:w-16 px-2 py-1 text-center text-sm font-semibold outline-none focus:border-black" 
                      type="number" 
                      min={1} 
                      defaultValue={item.quantity} 
                    />
                    
                    <button 
                      onClick={() => updateQuantity(item._id, item.size, 0)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      title="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end my-12">
            <div className="w-full sm:w-[450px]">
              <CartTotal />
              <div className="w-full text-end mt-6">
                <button 
                  onClick={() => setActiveTab('place-order')}
                  className="bg-black text-white text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-gray-800 transition-all flex items-center justify-center gap-2 ml-auto shadow-xl active:scale-95"
                >
                  PROCEED TO CHECKOUT
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
