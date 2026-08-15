import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { CheckCircle2, CreditCard, Banknote } from 'lucide-react';

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod');
  const { placeOrder, showNotification } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex.morgan@example.com',
    street: '5th Avenue, Suite 400',
    city: 'New York',
    state: 'NY',
    zipcode: '10001',
    country: 'USA',
    phone: '+1 212 555 0198'
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setFormData(data => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (!formData.firstName || !formData.email || !formData.street) {
      showNotification('Please fill out all required delivery fields.');
      return;
    }

    placeOrder(formData, method.toUpperCase());
  };

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col sm:flex-row justify-between gap-8 pt-6 sm:pt-12 min-h-[80vh] border-t border-gray-100 animate-fade-in">
      {/* Delivery Information Left Side */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        
        <div className="flex gap-3">
          <input 
            required 
            onChange={onChangeHandler} 
            name="firstName" 
            value={formData.firstName} 
            className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
            type="text" 
            placeholder="First name" 
          />
          <input 
            required 
            onChange={onChangeHandler} 
            name="lastName" 
            value={formData.lastName} 
            className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
            type="text" 
            placeholder="Last name" 
          />
        </div>

        <input 
          required 
          onChange={onChangeHandler} 
          name="email" 
          value={formData.email} 
          className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
          type="email" 
          placeholder="Email address" 
        />
        
        <input 
          required 
          onChange={onChangeHandler} 
          name="street" 
          value={formData.street} 
          className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
          type="text" 
          placeholder="Street address" 
        />

        <div className="flex gap-3">
          <input 
            required 
            onChange={onChangeHandler} 
            name="city" 
            value={formData.city} 
            className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
            type="text" 
            placeholder="City" 
          />
          <input 
            required 
            onChange={onChangeHandler} 
            name="state" 
            value={formData.state} 
            className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
            type="text" 
            placeholder="State" 
          />
        </div>

        <div className="flex gap-3">
          <input 
            required 
            onChange={onChangeHandler} 
            name="zipcode" 
            value={formData.zipcode} 
            className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
            type="number" 
            placeholder="Zip code" 
          />
          <input 
            required 
            onChange={onChangeHandler} 
            name="country" 
            value={formData.country} 
            className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
            type="text" 
            placeholder="Country" 
          />
        </div>

        <input 
          required 
          onChange={onChangeHandler} 
          name="phone" 
          value={formData.phone} 
          className="border border-gray-300 rounded-lg py-2.5 px-4 w-full text-sm outline-none focus:border-black" 
          type="text" 
          placeholder="Phone number" 
        />
      </div>

      {/* Right Side: Cart Summary & Payment Selection */}
      <div className="mt-8 sm:mt-0 flex flex-col justify-between w-full sm:max-w-[450px]">
        <div>
          <CartTotal />

          <div className="mt-12">
            <Title text1={'PAYMENT'} text2={'METHOD'} />
            
            <div className="flex flex-col lg:flex-row gap-3 mt-4">
              {/* Stripe Option */}
              <div 
                onClick={() => setMethod('stripe')} 
                className={`flex items-center gap-3 border p-3.5 px-4 rounded-xl cursor-pointer transition-all flex-1 ${
                  method === 'stripe' ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${method === 'stripe' ? 'border-black bg-black' : 'border-gray-300'}`}>
                  {method === 'stripe' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                </div>
                <img className="h-5 object-contain mx-auto" src={assets.stripe_logo} alt="Stripe" />
              </div>

              {/* Razorpay Option */}
              <div 
                onClick={() => setMethod('razorpay')} 
                className={`flex items-center gap-3 border p-3.5 px-4 rounded-xl cursor-pointer transition-all flex-1 ${
                  method === 'razorpay' ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${method === 'razorpay' ? 'border-black bg-black' : 'border-gray-300'}`}>
                  {method === 'razorpay' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                </div>
                <img className="h-5 object-contain mx-auto" src={assets.razorpay_logo} alt="Razorpay" />
              </div>

              {/* COD Option */}
              <div 
                onClick={() => setMethod('cod')} 
                className={`flex items-center gap-3 border p-3.5 px-4 rounded-xl cursor-pointer transition-all flex-1 ${
                  method === 'cod' ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${method === 'cod' ? 'border-black bg-black' : 'border-gray-300'}`}>
                  {method === 'cod' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                </div>
                <p className="text-xs font-bold text-gray-800 uppercase tracking-wide">CASH ON DELIVERY</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full text-end mt-8">
          <button 
            type="submit" 
            className="bg-black text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-xl active:scale-95 w-full sm:w-auto"
          >
            PLACE ORDER NOW
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
