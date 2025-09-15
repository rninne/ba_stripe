import React, { useState, useEffect, useMemo } from 'react';
import { HardwareService } from './services/HardwareService.js';
import HardwareCatalog from './components/HardwareCatalog.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import OrderSuccess from './components/OrderSuccess.jsx';
import './app.css';

export default function App() {
  const service = useMemo(() => new HardwareService(), []);
  const [currentView, setCurrentView] = useState('catalog');
  const [cart, setCart] = useState([]);
  const [orderData, setOrderData] = useState(null);

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'catalog';
      setCurrentView(hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view) => {
    window.location.hash = view;
  };

  const addToCart = (item, quantity = 1) => {
    const existingItem = cart.find(cartItem => cartItem.sys_id === item.sys_id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.sys_id === item.sys_id 
          ? { ...cartItem, quantity: cartItem.quantity + quantity }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity }]);
    }
  };

  const updateCartItem = (sysId, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.sys_id !== sysId));
    } else {
      setCart(cart.map(item => 
        item.sys_id === sysId ? { ...item, quantity } : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);

  const renderNavigation = () => (
    <nav className="portal-nav">
      <div className="nav-brand">
        <h1>ISP Hardware Portal</h1>
      </div>
      <div className="nav-links">
        <button 
          className={currentView === 'catalog' ? 'nav-link active' : 'nav-link'}
          onClick={() => navigate('catalog')}
        >
          Catalog
        </button>
        <button 
          className={currentView === 'cart' ? 'nav-link active' : 'nav-link'}
          onClick={() => navigate('cart')}
        >
          Cart ({cartItemCount})
        </button>
      </div>
    </nav>
  );

  const renderView = () => {
    switch(currentView) {
      case 'cart':
        return (
          <Cart 
            cart={cart}
            onUpdateItem={updateCartItem}
            onClearCart={clearCart}
            onCheckout={() => navigate('checkout')}
            total={cartTotal}
          />
        );
      case 'checkout':
        return (
          <Checkout 
            cart={cart}
            total={cartTotal}
            service={service}
            onSuccess={(data) => {
              setOrderData(data);
              clearCart();
              navigate('success');
            }}
            onCancel={() => navigate('cart')}
          />
        );
      case 'success':
        return (
          <OrderSuccess 
            orderData={orderData}
            onContinue={() => navigate('catalog')}
          />
        );
      default:
        return (
          <HardwareCatalog 
            service={service}
            onAddToCart={addToCart}
          />
        );
    }
  };

  return (
    <div className="portal-app">
      {renderNavigation()}
      <main className="portal-main">
        {renderView()}
      </main>
    </div>
  );
}