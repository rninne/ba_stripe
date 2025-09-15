import React from 'react';

export default function Cart({ cart, onUpdateItem, onClearCart, onCheckout, total }) {
  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2>Shopping Cart</h2>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button onClick={() => window.location.hash = 'catalog'} className="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <button onClick={onClearCart} className="clear-cart-btn">Clear Cart</button>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.sys_id} className="cart-item">
            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="item-model">Model: {item.model}</p>
              <p className="item-type">{item.device_type}</p>
            </div>
            
            <div className="item-controls">
              <div className="quantity-controls">
                <button 
                  onClick={() => onUpdateItem(item.sys_id, item.quantity - 1)}
                  className="qty-btn"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateItem(item.sys_id, item.quantity + 1)}
                  className="qty-btn"
                >
                  +
                </button>
              </div>
              
              <div className="item-pricing">
                <div className="unit-price">${item.price} each</div>
                <div className="line-total">${(parseFloat(item.price) * item.quantity).toFixed(2)}</div>
              </div>
              
              <button 
                onClick={() => onUpdateItem(item.sys_id, 0)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
          <span className="total-amount">${total.toFixed(2)}</span>
        </div>
        
        <div className="cart-actions">
          <button 
            onClick={() => window.location.hash = 'catalog'} 
            className="continue-shopping-btn"
          >
            Continue Shopping
          </button>
          <button onClick={onCheckout} className="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>

      <style jsx>{`
        .cart-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .cart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid #e9ecef;
        }

        .cart-header h2 {
          color: #2c3e50;
          margin: 0;
        }

        .clear-cart-btn {
          background: #dc3545;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 5px;
          cursor: pointer;
        }

        .empty-cart {
          text-align: center;
          padding: 3rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .cart-items {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          margin-bottom: 2rem;
        }

        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #f8f9fa;
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .item-details h3 {
          margin: 0 0 0.5rem 0;
          color: #2c3e50;
        }

        .item-model, .item-type {
          margin: 0.25rem 0;
          color: #6c757d;
          font-size: 0.9rem;
        }

        .item-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .qty-btn {
          background: #667eea;
          color: white;
          border: none;
          width: 30px;
          height: 30px;
          border-radius: 15px;
          cursor: pointer;
          font-weight: bold;
        }

        .quantity {
          min-width: 30px;
          text-align: center;
          font-weight: 600;
        }

        .item-pricing {
          text-align: right;
          min-width: 100px;
        }

        .unit-price {
          font-size: 0.9rem;
          color: #6c757d;
        }

        .line-total {
          font-weight: 700;
          color: #28a745;
          font-size: 1.1rem;
        }

        .remove-btn {
          background: #dc3545;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 5px;
          cursor: pointer;
        }

        .cart-summary {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e9ecef;
        }

        .total-amount {
          color: #28a745;
          font-size: 1.5rem;
        }

        .cart-actions {
          display: flex;
          gap: 1rem;
          justify-content: space-between;
        }

        .continue-shopping-btn {
          background: #6c757d;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
        }

        .checkout-btn {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
          border: none;
          padding: 0.75rem 2rem;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .cart-item {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }

          .item-controls {
            width: 100%;
            justify-content: space-between;
          }

          .cart-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}