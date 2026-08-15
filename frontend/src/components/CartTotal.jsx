import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

  const cartAmount = getCartAmount();

  return (
    <div className="w-full bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="text-xl">
        <Title text1={'CART'} text2={'TOTALS'} />
      </div>

      <div className="flex flex-col gap-3 mt-4 text-sm font-medium text-gray-700">
        <div className="flex justify-between pb-2 border-b border-gray-200">
          <p className="text-gray-500">Subtotal</p>
          <p className="text-gray-900 font-semibold">{currency} {cartAmount}.00</p>
        </div>
        <div className="flex justify-between pb-2 border-b border-gray-200">
          <p className="text-gray-500">Shipping Fee</p>
          <p className="text-gray-900 font-semibold">
            {cartAmount === 0 ? '$0.00' : `${currency} ${delivery_fee}.00`}
          </p>
        </div>
        <div className="flex justify-between pt-2 text-base font-bold text-gray-900">
          <p>Total</p>
          <p className="text-lg">
            {currency} {cartAmount === 0 ? 0 : cartAmount + delivery_fee}.00
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
