import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { Package, Truck, Clock, CheckCircle } from 'lucide-react';

const Orders = () => {
  const { orders, currency, showNotification } = useContext(ShopContext);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500 text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'Shipped':
      case 'Out for Delivery':
        return 'bg-blue-500 text-blue-700 bg-blue-50 border-blue-200';
      case 'Packing':
        return 'bg-amber-500 text-amber-700 bg-amber-50 border-amber-200';
      default:
        return 'bg-gray-500 text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="pt-8 border-t border-gray-100 animate-fade-in">
      <div className="text-2xl mb-6">
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      {orders.length === 0 ? (
        <div className="py-20 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200 my-6">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-lg font-semibold text-gray-800">No orders placed yet</p>
          <p className="text-sm text-gray-500 mt-1">Once you complete a purchase, your tracked orders will show up here.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div key={order.id} className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b border-gray-100 gap-2">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">ORDER ID</span>
                  <p className="font-mono font-bold text-gray-900 text-base">{order.id}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">DATE</span>
                  <p className="font-semibold text-gray-700 text-sm">{order.date}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">PAYMENT</span>
                  <p className="font-semibold text-gray-700 text-sm">{order.paymentMethod}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">TOTAL</span>
                  <p className="font-bold text-gray-900 text-base">{currency}{order.amount}.00</p>
                </div>
              </div>

              {/* Order Items */}
              <div className="flex flex-col gap-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-2 border-b border-gray-50 last:border-none">
                    <div className="flex items-center gap-4">
                      <img 
                        className="w-16 h-16 object-cover rounded-lg bg-gray-100" 
                        src={Array.isArray(item.image) ? item.image[0] : item.image} 
                        alt={item.name} 
                      />
                      <div>
                        <p className="sm:text-base font-semibold text-gray-900">{item.name}</p>
                        <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                          <p className="font-semibold">{currency}{item.price}</p>
                          <p>Quantity: <span className="font-semibold">{item.quantity}</span></p>
                          <p>Size: <span className="font-semibold px-2 py-0.5 border border-gray-200 rounded text-xs">{item.size}</span></p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-4 mt-2 sm:mt-0">
                      <div className="flex items-center gap-2">
                        <p className="min-w-2 h-2 rounded-full bg-emerald-500 animate-ping"></p>
                        <p className="min-w-2 h-2 rounded-full bg-emerald-500"></p>
                        <p className="text-sm font-semibold text-gray-800">{order.status}</p>
                      </div>

                      <button 
                        onClick={() => showNotification(`🚚 Order #${order.id} is currently: ${order.status}`)}
                        className="border border-gray-300 px-4 py-2 text-xs font-bold uppercase rounded-lg hover:border-black hover:bg-black hover:text-white transition-all"
                      >
                        Track Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
