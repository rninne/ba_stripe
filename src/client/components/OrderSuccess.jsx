import React from 'react';

export default function OrderSuccess({ orderData, onContinue }) {
  if (!orderData) return null;

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h2>Order Placed Successfully!</h2>
        <p className="success-message">
          Thank you for your hardware replacement order. A service request has been created 
          and our team will process your order shortly.
        </p>

        <div className="order-details">
          <h3>Order Details</h3>
          
          <div className="detail-row">
            <span className="label">Request Number:</span>
            <span className="value">{orderData.request_number}</span>
          </div>
          
          <div className="detail-row">
            <span className="label">Customer:</span>
            <span className="value">{orderData.customer_info.name}</span>
          </div>
          
          <div className="detail-row">
            <span className="label">Email:</span>
            <span className="value">{orderData.customer_info.email}</span>
          </div>
          
          <div className="detail-row">
            <span className="label">Total Amount:</span>
            <span className="value amount">${orderData.total.toFixed(2)}</span>
          </div>
          
          <div className="detail-row">
            <span className="label">Payment ID:</span>
            <span className="value">{orderData.payment_intent_id}</span>
          </div>
        </div>

        <div className="ordered-items">
          <h3>Items Ordered</h3>
          {orderData.items.map(item => (
            <div key={item.sys_id} className="ordered-item">
              <div className="item-info">
                <div className="item-name">{item.name}</div>
                <div className="item-model">Model: {item.model}</div>
              </div>
              <div className="item-quantity">Qty: {item.quantity}</div>
              <div className="item-price">${(parseFloat(item.price) * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="next-steps">
          <h3>What's Next?</h3>
          <ul>
            <li>You will receive a confirmation email shortly</li>
            <li>Our fulfillment team will prepare your order</li>
            <li>Equipment will be shipped or scheduled for installation</li>
            <li>You can track your request using the request number above</li>
          </ul>
        </div>

        <button onClick={onContinue} className="continue-btn">
          Continue Shopping
        </button>
      </div>

      <style jsx>{`
        .success-container {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }

        .success-card {
          background: white;
          padding: 3rem 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .success-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: bold;
          margin: 0 auto 2rem;
        }

        .success-card h2 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .success-message {
          color: #6c757d;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .order-details, .ordered-items, .next-steps {
          text-align: left;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .order-details h3, .ordered-items h3, .next-steps h3 {
          color: #2c3e50;
          margin: 0 0 1rem 0;
          text-align: center;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 0;
          border-bottom: 1px solid #e9ecef;
        }

        .detail-row:last-child {
          border-bottom: none;
        }

        .label {
          font-weight: 600;
          color: #495057;
        }

        .value {
          color: #6c757d;
        }

        .value.amount {
          color: #28a745;
          font-weight: 700;
          font-size: 1.1rem;
        }

        .ordered-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 0;
          border-bottom: 1px solid #e9ecef;
        }

        .ordered-item:last-child {
          border-bottom: none;
        }

        .item-name {
          font-weight: 600;
          color: #2c3e50;
        }

        .item-model {
          color: #6c757d;
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }

        .item-quantity {
          color: #495057;
          font-weight: 500;
        }

        .item-price {
          color: #28a745;
          font-weight: 600;
        }

        .next-steps ul {
          margin: 0;
          padding-left: 1.5rem;
        }

        .next-steps li {
          color: #6c757d;
          margin-bottom: 0.5rem;
          line-height: 1.5;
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
          transition: all 0.3s ease;
        }

        .continue-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }

        @media (max-width: 768px) {
          .success-card {
            padding: 2rem 1rem;
          }
          
          .ordered-item {
            flex-direction: column;
            gap: 0.5rem;
            align-items: flex-start;
          }
          
          .detail-row {
            flex-direction: column;
            gap: 0.25rem;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}