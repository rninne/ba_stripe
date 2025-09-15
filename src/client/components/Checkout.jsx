import React, { useState } from 'react';

export default function Checkout({ cart, total, service, onSuccess, onCancel }) {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!customerInfo.name.trim()) newErrors.name = 'Name is required';
    if (!customerInfo.email.trim()) newErrors.email = 'Email is required';
    if (!customerInfo.phone.trim()) newErrors.phone = 'Phone is required';
    if (!customerInfo.address.trim()) newErrors.address = 'Address is required';
    
    if (customerInfo.email && !/\S+@\S+\.\S+/.test(customerInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setProcessing(true);
    
    try {
      // Simulate Stripe payment processing
      const paymentResult = await service.processPayment({
        amount: total * 100, // Stripe expects cents
        currency: 'usd'
      });
      
      if (paymentResult.success) {
        // Create service request
        const orderData = {
          customer_info: customerInfo,
          items: cart,
          total: total,
          payment_intent_id: paymentResult.payment_intent_id
        };
        
        const serviceRequest = await service.createServiceRequest(orderData);
        
        onSuccess({
          ...orderData,
          request_number: serviceRequest.number || 'REQ' + Date.now()
        });
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setErrors({ submit: 'Payment processing failed. Please try again.' });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h2>Checkout</h2>
        <button onClick={onCancel} className="back-btn">← Back to Cart</button>
      </div>

      <div className="checkout-content">
        <div className="customer-form">
          <h3>Customer Information</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                type="text"
                value={customerInfo.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={errors.name ? 'error' : ''}
                disabled={processing}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                value={customerInfo.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={errors.email ? 'error' : ''}
                disabled={processing}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                id="phone"
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className={errors.phone ? 'error' : ''}
                disabled={processing}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="address">Service Address *</label>
              <textarea
                id="address"
                rows="3"
                value={customerInfo.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className={errors.address ? 'error' : ''}
                disabled={processing}
                placeholder="Enter your complete service address where equipment will be delivered/installed"
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            {errors.submit && (
              <div className="submit-error">{errors.submit}</div>
            )}

            <button 
              type="submit" 
              className="place-order-btn"
              disabled={processing}
            >
              {processing ? 'Processing Payment...' : `Place Order - $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.sys_id} className="summary-item">
                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  <div className="item-details">Qty: {item.quantity}</div>
                </div>
                <div className="item-total">
                  ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="summary-total">
            <div className="total-row">
              <span>Total:</span>
              <span className="total-amount">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="payment-info">
            <h4>Payment Information</h4>
            <p>This is a demo implementation. In production, Stripe payment form would appear here.</p>
            <div className="demo-card">
              <div className="card-info">Demo Credit Card</div>
              <div className="card-number">**** **** **** 4242</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .checkout-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .checkout-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid #e9ecef;
        }

        .checkout-header h2 {
          color: #2c3e50;
          margin: 0;
        }

        .back-btn {
          background: #6c757d;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 5px;
          cursor: pointer;
        }

        .checkout-content {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 2rem;
        }

        .customer-form, .order-summary {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .customer-form h3, .order-summary h3 {
          margin: 0 0 1.5rem 0;
          color: #2c3e50;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          color: #495057;
          font-weight: 600;
        }

        .form-group input, .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e9ecef;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: #667eea;
        }

        .form-group input.error, .form-group textarea.error {
          border-color: #dc3545;
        }

        .error-message {
          color: #dc3545;
          font-size: 0.875rem;
          margin-top: 0.25rem;
          display: block;
        }

        .submit-error {
          background: #f8d7da;
          color: #721c24;
          padding: 0.75rem;
          border-radius: 5px;
          margin-bottom: 1rem;
          border: 1px solid #f5c6cb;
        }

        .place-order-btn {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          font-size: 1.1rem;
          width: 100%;
          transition: all 0.3s ease;
        }

        .place-order-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .place-order-btn:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
        }

        .summary-items {
          margin-bottom: 1.5rem;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 1rem 0;
          border-bottom: 1px solid #f8f9fa;
        }

        .item-name {
          font-weight: 600;
          color: #2c3e50;
        }

        .item-details {
          color: #6c757d;
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }

        .item-total {
          font-weight: 600;
          color: #28a745;
        }

        .summary-total {
          border-top: 2px solid #e9ecef;
          padding-top: 1rem;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.2rem;
          font-weight: 700;
        }

        .total-amount {
          color: #28a745;
          font-size: 1.5rem;
        }

        .payment-info {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid #e9ecef;
        }

        .payment-info h4 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .payment-info p {
          color: #6c757d;
          font-style: italic;
          margin-bottom: 1rem;
        }

        .demo-card {
          background: #f8f9fa;
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid #e9ecef;
        }

        .card-info {
          font-weight: 600;
          color: #495057;
        }

        .card-number {
          color: #6c757d;
          font-family: monospace;
          margin-top: 0.25rem;
        }

        @media (max-width: 768px) {
          .checkout-content {
            grid-template-columns: 1fr;
          }
          
          .checkout-header {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}