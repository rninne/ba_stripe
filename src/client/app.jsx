import React, { useState, useEffect, useMemo } from 'react';
import { HardwareService } from './services/HardwareService.js';
import HardwareCatalog from './components/HardwareCatalog.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import OrderSuccess from './components/OrderSuccess.jsx';
import './app.css';

// Simple URL parameter parser
function parseUrlParams() {
  const params = {};
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
  
  // Merge search params and hash params
  for (const [key, value] of searchParams) {
    params[key] = value;
  }
  for (const [key, value] of hashParams) {
    params[key] = value;
  }
  
  return params;
}

export default function App() {
  const service = useMemo(() => new HardwareService(), []);
  const [currentView, setCurrentView] = useState('catalog');
  const [cart, setCart] = useState([]);
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle hash-based routing and Stripe returns
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'catalog';
      const urlParams = parseUrlParams();
      
      // Handle Stripe return
      if (hash.startsWith('success') && urlParams.session_id) {
        handleStripeReturn(urlParams.session_id);
        return;
      }
      
      // Regular navigation
      setCurrentView(hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Handle return from Stripe checkout
  const handleStripeReturn = async (sessionId) => {
    setLoading(true);
    setCurrentView('processing');
    
    try {
      // Get session status and process the order
      const { result } = await service.getSessionStatus(sessionId);
      
      if (result.status === 'complete') {
        // Payment successful - prepare order data for success page
        const orderInfo = {
          session_id: sessionId,
          customer_email: result.customer_email,
          amount_total: result.amount_total,
          payment_intent: result.payment_intent,
          service_request: result.service_request,
          status: 'complete'
        };
        
        setOrderData(orderInfo);
        setCurrentView('success');
        clearCart();
        
        // Clean up URL
        window.history.replaceState({}, document.title, window.location.pathname + '#success');
      } else if (result.status === 'open') {
        // Payment not completed - redirect back to checkout
        setCurrentView('checkout');
      } else {
        // Payment failed or other status
        setCurrentView('payment-failed');
      }
    } catch (error) {
      console.error('Error processing Stripe return:', error);
      setCurrentView('payment-error');
    } finally {
      setLoading(false);
    }
  };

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
    if (loading) {
      return (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <h2>Processing your payment...</h2>
          <p>Please wait while we confirm your order and set up your service request.</p>
        </div>
      );
    }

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
      case 'payment-failed':
        return (
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h2>Payment Not Completed</h2>
            <p>Your payment was not completed. Please try again or contact support if you continue to experience issues.</p>
            <button onClick={() => navigate('cart')} className="retry-btn">
              Return to Cart
            </button>
          </div>
        );
      case 'payment-error':
        return (
          <div className="error-container">
            <div className="error-icon">❌</div>
            <h2>Payment Error</h2>
            <p>There was an error processing your payment. Please try again or contact support.</p>
            <button onClick={() => navigate('cart')} className="retry-btn">
              Return to Cart
            </button>
          </div>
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
      
      <style jsx>{`
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          text-align: center;
        }

        .loading-spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 2rem;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .loading-container h2 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .loading-container p {
          color: #6c757d;
          max-width: 500px;
          line-height: 1.6;
        }

        .error-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          text-align: center;
          max-width: 500px;
          margin: 0 auto;
        }

        .error-icon {
          font-size: 4rem;
          margin-bottom: 2rem;
        }

        .error-container h2 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .error-container p {
          color: #6c757d;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .retry-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }

        .retry-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }
      `}</style>
    </div>
  );
}