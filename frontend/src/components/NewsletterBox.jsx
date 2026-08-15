import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Mail } from 'lucide-react';

const NewsletterBox = () => {
  const [email, setEmail] = useState('');
  const { showNotification } = useContext(ShopContext);

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (email.trim()) {
      showNotification('🎉 Thanks for subscribing! Check your email for 20% OFF coupon code.');
      setEmail('');
    }
  };

  return (
    <div className="text-center py-12 px-6 my-10 bg-black text-white rounded-2xl shadow-xl relative overflow-hidden">
      <div className="relative z-10 max-w-xl mx-auto">
        <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-4 backdrop-blur-sm">
          <Mail className="w-6 h-6 text-white" />
        </div>
        <p className="text-2xl sm:text-3xl font-medium font-prata tracking-wide">
          Subscribe now & get 20% off
        </p>
        <p className="text-gray-400 mt-2 text-sm">
          Join our VIP club for exclusive drop alerts, private sales, and seasonal styling guides.
        </p>

        <form onSubmit={onSubmitHandler} className="flex items-center gap-2 mx-auto mt-6 bg-white/10 p-1.5 rounded-full border border-white/20 backdrop-blur-md">
          <input 
            className="w-full bg-transparent outline-none px-4 py-2 text-sm text-white placeholder-gray-400" 
            type="email" 
            placeholder="Enter your email address..." 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <button 
            type="submit" 
            className="bg-white text-black font-semibold text-xs uppercase px-7 py-3 rounded-full hover:bg-gray-200 transition-colors shrink-0"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewsletterBox;
