import React, { useContext } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import Toast from './components/Toast';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Collection from './pages/Collection';
import Product from './pages/Product';
import Cart from './pages/Cart';
import PlaceOrder from './pages/PlaceOrder';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import About from './pages/About';
import Contact from './pages/Contact';

import { ShopContext } from './context/ShopContext';

const App = () => {
  const { activeTab } = useContext(ShopContext);

  const renderCurrentPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'collection':
        return <Collection />;
      case 'product':
        return <Product />;
      case 'cart':
        return <Cart />;
      case 'place-order':
        return <PlaceOrder />;
      case 'orders':
        return <Orders />;
      case 'admin':
        return <Admin />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-gray-800">
      <Toast />
      <div>
        <Navbar />
        <SearchBar />
        <main className="container-custom">
          {renderCurrentPage()}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
