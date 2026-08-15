import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
import { Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const Product = () => {
  const { products, selectedProductId, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const item = products.find(p => p._id === selectedProductId) || products[0];
    if (item) {
      setProductData(item);
      setImage(Array.isArray(item.image) ? item.image[0] : item.image);
      setSize('');

      // Find related products in same category
      const related = products.filter(
        p => p.category === item.category && p._id !== item._id
      ).slice(0, 5);
      setRelatedProducts(related);
    }
  }, [selectedProductId, products]);

  if (!productData) return <div className="opacity-0">Loading...</div>;

  const imagesList = Array.isArray(productData.image) ? productData.image : [productData.image];

  return (
    <div className="pt-8 transition-opacity ease-in duration-500 animate-fade-in">
      {/* Product Data Section */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        
        {/* Product Images */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-start sm:w-[18.7%] w-full gap-2">
            {imagesList.map((item, index) => (
              <img 
                onClick={() => setImage(item)} 
                src={item} 
                key={index} 
                className={`w-[24%] sm:w-full aspect-square object-cover rounded-lg cursor-pointer border-2 transition-all ${
                  image === item ? 'border-black opacity-100 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
                alt="Product thumbnail preview"
              />
            ))}
          </div>

          <div className="w-full sm:w-[80%] aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm">
            <img className="w-full h-full object-cover object-top" src={image} alt={productData.name} />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl sm:text-3xl mt-2 text-gray-900 font-prata">{productData.name}</h1>
          
          <div className="flex items-center gap-1 mt-3">
            {[1, 2, 3, 4].map(star => (
              <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
            <Star className="w-4 h-4 fill-gray-200 text-gray-300" />
            <p className="pl-2 text-sm text-gray-500">(122 Customer Reviews)</p>
          </div>

          <p className="mt-5 text-3xl font-bold text-gray-900">{currency}{productData.price}</p>
          <p className="mt-5 text-gray-600 md:w-4/5 leading-relaxed text-sm">{productData.description}</p>

          <div className="flex flex-col gap-4 my-8">
            <p className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button 
                  onClick={() => setSize(item)} 
                  className={`border-2 py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                    item === size 
                      ? 'border-black bg-black text-white shadow-md' 
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => addToCart(productData._id, size)} 
            className="bg-black text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all active:scale-95 shadow-lg"
          >
            ADD TO CART
          </button>

          <hr className="mt-8 sm:w-4/5 border-gray-200" />

          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-2.5">
            <p className="flex items-center gap-2 text-gray-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Original product.
            </p>
            <p className="flex items-center gap-2 text-gray-700 font-medium">
              <Truck className="w-4 h-4 text-blue-600" /> Cash on delivery is available on this item.
            </p>
            <p className="flex items-center gap-2 text-gray-700 font-medium">
              <RotateCcw className="w-4 h-4 text-purple-600" /> Easy return and exchange policy within 7 days.
            </p>
          </div>
        </div>
      </div>

      {/* Description & Review Section */}
      <div className="mt-20">
        <div className="flex border border-gray-200 rounded-t-xl overflow-hidden bg-gray-50/50">
          <b className="border-r border-b-0 border-gray-200 px-5 py-3 text-sm bg-white font-semibold text-gray-900">Description</b>
          <p className="border-b-0 px-5 py-3 text-sm text-gray-500 font-medium cursor-pointer hover:text-black">Reviews (122)</p>
        </div>
        <div className="flex flex-col gap-4 border border-t-0 border-gray-200 p-6 text-sm text-gray-600 rounded-b-xl leading-relaxed bg-white">
          <p>
            An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence.
          </p>
          <p>
            E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer. They typically display products along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.
          </p>
        </div>
      </div>

      {/* Display Related Products */}
      {relatedProducts.length > 0 && (
        <div className="my-24">
          <div className="text-center text-3xl py-2">
            <Title text1={'RELATED'} text2={'PRODUCTS'} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 mt-6">
            {relatedProducts.map(item => (
              <ProductItem 
                key={item._id} 
                id={item._id} 
                image={item.image} 
                name={item.name} 
                price={item.price} 
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
