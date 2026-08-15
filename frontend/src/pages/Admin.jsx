import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { PlusCircle, List, ShoppingBag, Trash2, Upload, Shield, Check } from 'lucide-react';

const Admin = () => {
  const { products, addProduct, deleteProduct, orders, updateOrderStatus, currency } = useContext(ShopContext);
  const [activeAdminTab, setActiveAdminTab] = useState('list'); // 'add', 'list', 'orders'

  // Add Product Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Men');
  const [subCategory, setSubCategory] = useState('Topwear');
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop');

  const handleSizeToggle = (size) => {
    if (sizes.includes(size)) {
      setSizes(sizes.filter(s => s !== size));
    } else {
      setSizes([...sizes, size]);
    }
  };

  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || sizes.length === 0) {
      alert("Please fill title, price, and select at least one size.");
      return;
    }

    addProduct({
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      bestseller,
      sizes,
      image: [imageUrl]
    });

    // Reset Form
    setName('');
    setDescription('');
    setPrice('');
    setSizes([]);
    setActiveAdminTab('list');
  };

  return (
    <div className="pt-6 border-t border-gray-100 animate-fade-in">
      {/* Admin Header Banner */}
      <div className="bg-gray-900 text-white p-6 rounded-2xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-prata tracking-wide">Forever Admin Control Panel</h1>
            <p className="text-xs text-gray-400 mt-0.5">Manage products catalog, upload new stock, and handle customer order dispatches.</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-white/10 p-1 rounded-xl backdrop-blur-md border border-white/10">
          <button 
            onClick={() => setActiveAdminTab('add')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase flex items-center gap-1.5 transition-all ${
              activeAdminTab === 'add' ? 'bg-white text-black shadow-md' : 'text-gray-300 hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            Add Product
          </button>
          <button 
            onClick={() => setActiveAdminTab('list')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase flex items-center gap-1.5 transition-all ${
              activeAdminTab === 'list' ? 'bg-white text-black shadow-md' : 'text-gray-300 hover:text-white'
            }`}
          >
            <List className="w-4 h-4" />
            All Products ({products.length})
          </button>
          <button 
            onClick={() => setActiveAdminTab('orders')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase flex items-center gap-1.5 transition-all ${
              activeAdminTab === 'orders' ? 'bg-white text-black shadow-md' : 'text-gray-300 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Orders ({orders.length})
          </button>
        </div>
      </div>

      {/* TAB 1: ADD PRODUCT */}
      {activeAdminTab === 'add' && (
        <form onSubmit={handleAddProductSubmit} className="max-w-2xl bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="text-xl mb-6">
            <Title text1={'ADD'} text2={'NEW PRODUCT'} />
          </div>

          <div className="flex flex-col gap-5">
            {/* Image Preview & URL */}
            <div>
              <p className="text-sm font-semibold text-gray-800 mb-2">Product Image URL</p>
              <div className="flex items-center gap-4">
                <img className="w-20 h-20 object-cover rounded-xl border bg-gray-50" src={imageUrl} alt="Preview" />
                <div className="flex-1">
                  <input 
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-black font-mono text-xs" 
                    type="url" 
                    value={imageUrl} 
                    onChange={(e) => setImageUrl(e.target.value)} 
                    placeholder="https://images.unsplash.com/..." 
                    required 
                  />
                  <p className="text-[11px] text-gray-400 mt-1">Paste Unsplash or direct image URL</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800 mb-1">Product Name</p>
              <input 
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-black" 
                type="text" 
                placeholder="Type title here..." 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800 mb-1">Product Description</p>
              <textarea 
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-black min-h-[100px]" 
                placeholder="Write detailed description here..." 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                required 
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-800 mb-1">Category</p>
                <select 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-black bg-white"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                </select>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800 mb-1">Sub Category</p>
                <select 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-black bg-white"
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                >
                  <option value="Topwear">Topwear</option>
                  <option value="Bottomwear">Bottomwear</option>
                  <option value="Winterwear">Winterwear</option>
                </select>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800 mb-1">Price ($)</p>
                <input 
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-black" 
                  type="number" 
                  placeholder="25" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                  required 
                />
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800 mb-2">Available Sizes</p>
              <div className="flex gap-3">
                {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                  <button 
                    type="button"
                    key={sz}
                    onClick={() => handleSizeToggle(sz)}
                    className={`w-10 h-10 rounded-lg font-bold text-xs transition-all border ${
                      sizes.includes(sz) ? 'bg-black text-white border-black' : 'bg-gray-100 text-gray-700 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input 
                type="checkbox" 
                id="bestseller" 
                className="w-4 h-4 accent-black cursor-pointer"
                checked={bestseller} 
                onChange={(e) => setBestseller(e.target.checked)} 
              />
              <label htmlFor="bestseller" className="text-sm font-semibold text-gray-800 cursor-pointer">
                Add to Bestseller Showcase
              </label>
            </div>

            <button 
              type="submit" 
              className="bg-black text-white py-3.5 px-8 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all mt-4 shadow-lg w-full sm:w-auto self-start"
            >
              ADD PRODUCT TO STORE
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: LIST PRODUCTS */}
      {activeAdminTab === 'list' && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="text-xl mb-6">
            <Title text1={'ALL'} text2={'PRODUCTS LIST'} />
          </div>

          <div className="flex flex-col gap-2">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] items-center py-3 px-4 bg-gray-100 rounded-xl text-xs font-bold text-gray-700 uppercase tracking-wider">
              <span>Image</span>
              <span>Name</span>
              <span>Category</span>
              <span>Price</span>
              <span>Bestseller</span>
              <span className="text-center">Action</span>
            </div>

            {/* Product Rows */}
            {products.map((item) => (
              <div 
                key={item._id} 
                className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] items-center gap-4 py-3 px-4 border-b border-gray-100 text-sm text-gray-700 hover:bg-gray-50/80 rounded-xl transition-all"
              >
                <img className="w-12 h-12 object-cover rounded-lg bg-gray-100" src={Array.isArray(item.image) ? item.image[0] : item.image} alt={item.name} />
                <p className="font-semibold text-gray-900 line-clamp-1">{item.name}</p>
                <span className="hidden md:inline font-medium text-gray-500">{item.category} ({item.subCategory})</span>
                <span className="hidden md:inline font-bold text-gray-900">{currency}{item.price}</span>
                <span className="hidden md:inline text-xs font-semibold">
                  {item.bestseller ? <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">Yes</span> : 'No'}
                </span>
                <div className="text-center">
                  <button 
                    onClick={() => deleteProduct(item._id)} 
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete Product"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS MANAGEMENT */}
      {activeAdminTab === 'orders' && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="text-xl mb-6">
            <Title text1={'CUSTOMER'} text2={'ORDERS MANAGEMENT'} />
          </div>

          <div className="flex flex-col gap-6">
            {orders.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white border border-gray-200 rounded-xl">
                    <ShoppingBag className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-base">Order #{order.id}</p>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">
                      Items: {order.items.map(i => `${i.name} (${i.size}) x${i.quantity}`).join(', ')}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Deliver to: {order.address.firstName} {order.address.lastName}, {order.address.city}, {order.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
                  <span className="font-bold text-gray-900 text-base">{currency}{order.amount}.00</span>
                  
                  {/* Status Dropdown */}
                  <select 
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    className="border-2 border-gray-300 text-xs font-bold px-3 py-2 rounded-lg bg-white outline-none focus:border-black cursor-pointer text-gray-800"
                  >
                    <option value="Order Placed">Order Placed</option>
                    <option value="Packing">Packing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
