import React, { useState, useCallback } from 'react';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { getStripe } from '../utils/stripe.js';

export default function Checkout({ cart, total, service, onSuccess, onCancel }) {
  const [customerInfo, setCustomerInfo] = useState({
    name: 'P. Sherman',
    email: 'p.sherman@disney.pixar',
    phone: '0123456789',
    address: '42 Wallaby Way, Sydney 2000'
  });
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('customer-info'); // 'customer-info' or 'payment'
  const [stripePromise, setStripePromise] = useState(null);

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

  const fetchClientSecret = useCallback(async () => {
    try {
      // Build session data
      const sessionData = {
        line_items: service.buildStripeLineItems(cart),
        return_url: service.buildReturnUrl(),
        customer_email: customerInfo.email,
        metadata: {
          customer_info: JSON.stringify(customerInfo),
          cart_items: JSON.stringify(cart),
          create_request: 'true'
        }
      };

      // Create checkout session
      const { result } = await service.createCheckoutSession(sessionData);
      return result.clientSecret;

    } catch (error) {
      console.error('Error creating checkout session:', error);
      setErrors({ submit: error.message });
      throw error;
    }
  }, [cart, customerInfo, service]);

  const options = {fetchClientSecret};

  const handleContinueToPayment = async () => {
    if (!validateForm()) return;
    
    try {
      // Initialize Stripe
      const stripe = await getStripe(service);
      setStripePromise(stripe);
      setStep('payment');
    } catch (error) {
      setErrors({ submit: error.message });
    }
  };

  if (step === 'payment' && stripePromise) {
    return (
      <div className="checkout-container">
        <div className="checkout-header">
          <h2>Complete Payment</h2>
          <button onClick={() => setStep('customer-info')} className="back-btn">← Back to Customer Info</button>
        </div>

        <div className="payment-content">
          <div className="customer-summary">
            <h3>Order Summary</h3>
            <div className="customer-details">
              <p><strong>Customer:</strong> {customerInfo.name}</p>
              <p><strong>Email:</strong> {customerInfo.email}</p>
              <p><strong>Phone:</strong> {customerInfo.phone}</p>
            </div>
            
            <div className="order-items">
              {cart.map(item => (
                <div key={item.sys_id} className="order-item">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">Qty: {item.quantity}</span>
                  <span className="item-price">${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="order-total">
              <strong>Total: ${total.toFixed(2)}</strong>
            </div>
          </div>

          <div className="embedded-checkout">
            <EmbeddedCheckoutProvider
              stripe={stripePromise}
              options={options}
            >
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          </div>
        </div>

        <style jsx>{`
          .checkout-container {
            max-width: 1200px;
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

          .payment-content {
            display: grid;
            grid-template-columns: 400px 1fr;
            gap: 2rem;
          }

          .customer-summary {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            height: fit-content;
          }

          .customer-summary h3 {
            margin: 0 0 1.5rem 0;
            color: #2c3e50;
          }

          .customer-details p {
            margin: 0.5rem 0;
            color: #495057;
          }

          .order-items {
            margin: 1.5rem 0;
            padding-top: 1rem;
            border-top: 1px solid #e9ecef;
          }

          .order-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.5rem 0;
            border-bottom: 1px solid #f8f9fa;
          }

          .item-name {
            font-weight: 600;
            color: #2c3e50;
            flex: 1;
          }

          .item-quantity {
            color: #6c757d;
            margin: 0 1rem;
          }

          .item-price {
            font-weight: 600;
            color: #28a745;
          }

          .order-total {
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 2px solid #e9ecef;
            font-size: 1.2rem;
            color: #2c3e50;
          }

          .embedded-checkout {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            overflow: hidden;
          }

          @media (max-width: 768px) {
            .payment-content {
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

  // Customer information form
  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h2>Customer Information</h2>
        <button onClick={onCancel} className="back-btn">← Back to Cart</button>
      </div>

      <div className="checkout-content">
        <div className="customer-form">
          <h3>Enter Your Details</h3>
          
          <form onSubmit={(e) => { e.preventDefault(); handleContinueToPayment(); }}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                type="text"
                value={customerInfo.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={errors.name ? 'error' : ''}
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
                placeholder="Enter your complete service address where equipment will be delivered/installed"
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            {errors.submit && (
              <div className="submit-error">{errors.submit}</div>
            )}

            <button type="submit" className="continue-btn">
              Continue to Payment - ${total.toFixed(2)}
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
            <h4>Secure Payment</h4>
            <p>Your payment information is processed securely by Stripe. We never store your payment details.</p>
            <div className="security-badges">
              <span className="badge">🔒 SSL Encrypted</span>
              <span className="badge">💳 PCI Compliant</span>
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

        .continue-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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

        .continue-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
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
          margin-bottom: 1rem;
          line-height: 1.5;
        }

        .security-badges {
          display: flex;
          gap: 1rem;
        }

        .badge {
          background: #f8f9fa;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.875rem;
          color: #495057;
          border: 1px solid #e9ecef;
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