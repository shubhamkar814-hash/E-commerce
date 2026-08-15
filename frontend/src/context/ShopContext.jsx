import React, { createContext, useState, useEffect } from 'react';
import { products as initialProducts } from '../assets/assets';

export const ShopContext = createContext();

const backendUrl = "http://localhost:4000";

const ShopContextProvider = (props) => {
  const currency = '$';
  const delivery_fee = 10;

  const [productsList, setProductsList] = useState(() => {
    const saved = localStorage.getItem('forever_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('forever_cart');
    return saved ? JSON.parse(saved) : {};
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('forever_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: "ORD-98214",
        date: new Date(Date.now() - 86400000).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
        items: [
          { ...initialProducts[0], size: "M", quantity: 1 },
          { ...initialProducts[1], size: "L", quantity: 1 }
        ],
        amount: 310,
        address: { firstName: "Sarah", lastName: "Jenkins", street: "742 Evergreen Terrace", city: "Springfield", state: "IL", zip: "62704" },
        paymentMethod: "Stripe",
        status: "Shipped"
      }
    ];
  });

  const [activeTab, setActiveTab] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState('aaaaa');
  const [toastMessage, setToastMessage] = useState(null);

  // Sync products from backend API on mount
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/product/list`);
      const data = await response.json();
      if (data.success && data.products.length > 0) {
        setProductsList(data.products);
      }
    } catch (error) {
      console.log("ℹ️ Backend server offline, utilizing local state for products.");
    }
  };

  // Sync orders from backend API on mount
  const fetchOrders = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/order/list`);
      const data = await response.json();
      if (data.success && data.orders.length > 0) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.log("ℹ️ Backend server offline, utilizing local state for orders.");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Sync local storage as fallback
  useEffect(() => {
    localStorage.setItem('forever_products', JSON.stringify(productsList));
  }, [productsList]);

  useEffect(() => {
    localStorage.setItem('forever_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('forever_orders', JSON.stringify(orders));
  }, [orders]);

  const showNotification = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (itemId, size) => {
    if (!size) {
      showNotification('⚠️ Please Select Product Size first!');
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartItems(cartData);
    showNotification('✨ Product Added to Cart successfully!');
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = productsList.find((product) => product._id === items);
      if (!itemInfo) continue;
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalAmount;
  };

  const navigateToProduct = (id) => {
    setSelectedProductId(id);
    setActiveTab('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const placeOrder = async (deliveryData, paymentMethod) => {
    let orderItems = [];
    for (const itemId in cartItems) {
      const itemInfo = productsList.find((p) => p._id === itemId);
      if (!itemInfo) continue;
      for (const size in cartItems[itemId]) {
        if (cartItems[itemId][size] > 0) {
          orderItems.push({
            ...itemInfo,
            size: size,
            quantity: cartItems[itemId][size]
          });
        }
      }
    }

    if (orderItems.length === 0) {
      showNotification('Your cart is empty!');
      return false;
    }

    const orderDataPayload = {
      items: orderItems,
      amount: getCartAmount() + delivery_fee,
      address: deliveryData,
      paymentMethod: paymentMethod
    };

    // Try posting to API
    try {
      const response = await fetch(`${backendUrl}/api/order/place`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDataPayload)
      });
      const resData = await response.json();
      if (resData.success && resData.order) {
        setOrders([resData.order, ...orders]);
      } else {
        const fallbackOrder = {
          id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
          date: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
          items: orderItems,
          amount: orderDataPayload.amount,
          address: deliveryData,
          paymentMethod: paymentMethod,
          status: "Order Placed"
        };
        setOrders([fallbackOrder, ...orders]);
      }
    } catch (err) {
      const fallbackOrder = {
        id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
        date: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
        items: orderItems,
        amount: orderDataPayload.amount,
        address: deliveryData,
        paymentMethod: paymentMethod,
        status: "Order Placed"
      };
      setOrders([fallbackOrder, ...orders]);
    }

    setCartItems({});
    showNotification('🎉 Order placed successfully!');
    setActiveTab('orders');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return true;
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    try {
      await fetch(`${backendUrl}/api/order/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status: newStatus })
      });
    } catch (e) {
      // Local state fallback already updated
    }
    showNotification(`Order #${orderId} status updated to: ${newStatus}`);
  };

  const addProduct = async (newProduct) => {
    const localProduct = {
      ...newProduct,
      _id: "p_" + Date.now(),
      date: Date.now(),
    };

    setProductsList([localProduct, ...productsList]);

    try {
      await fetch(`${backendUrl}/api/product/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      fetchProducts();
    } catch (e) {
      // Local state fallback already updated
    }

    showNotification('✅ New Product Added Successfully!');
  };

  const deleteProduct = async (id) => {
    setProductsList(productsList.filter(p => p._id !== id));
    try {
      await fetch(`${backendUrl}/api/product/remove`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
    } catch (e) {
      // Local state fallback already updated
    }
    showNotification('🗑️ Product Deleted');
  };

  const value = {
    products: productsList,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    activeTab,
    setActiveTab,
    selectedProductId,
    setSelectedProductId,
    navigateToProduct,
    orders,
    placeOrder,
    updateOrderStatus,
    addProduct,
    deleteProduct,
    toastMessage,
    showNotification,
    backendUrl
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
