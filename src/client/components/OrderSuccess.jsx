import React from 'react';

export default function OrderSuccess({ orderData, onContinue }) {
  if (!orderData) return null;

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h2>Payment Successful!</h2>
        <p className="success-message">
          Thank you for your hardware replacement order. Your payment has been processed 
          and a service request has been automatically created for fulfillment.
        </p>

        <div className="order-details">
          <h3>Payment Details</h3>
          
          {orderData.service_request && (
            <div className="detail-row">
              <span className="label">Service Request:</span>
              <span className="value">{orderData.service_request.number}</span>
            </div>
          )}
          
          <div className="detail-row">
            <span className="label">Customer Email:</span>
            <span className="value">{orderData.customer_email}</span>
          </div>
          
          <div className="detail-row">
            <span className="label">Total Amount:</span>
            <span className="value amount">${(orderData.amount_total / 100).toFixed(2)}</span>
          </div>
          
          <div className="detail-row">
            <span className="label">Payment ID:</span>
            <span className="value">{orderData.payment_intent}</span>
          </div>

          <div className="detail-row">
            <span className="label">Session ID:</span>
            <span className="value">{orderData.session_id}</span>
          </div>
        </div>

        <div className="next-steps">
          <h3>What's Next?</h3>
          <ul>
            <li>You will receive a confirmation email at {orderData.customer_email}</li>
            <li>Our fulfillment team will process your hardware order</li>
            <li>Equipment will be shipped to your service address or scheduled for installation</li>
            {orderData.service_request && (
              <li>Track your request using service request number: <strong>{orderData.service_request.number}</strong></li>
            )}
            <li>Your new hardware will be automatically added to our system after fulfillment</li>
          </ul>
        </div>

        {orderData.service_request ? (
          <div className="service-request-info">
            <h4>🎫 Service Request Created</h4>
            <p>
              Your order has been converted into service request <strong>{orderData.service_request.number}</strong>.
              You can reference this number when contacting support about your order.
            </p>
          </div>
        ) : (
          <div className="service-request-info warning">
            <h4>⏳ Processing Service Request</h4>
            <p>
              Your payment was successful, and we're setting up your service request. 
              You'll receive confirmation once processing is complete.
            </p>
          </div>
        )}

        <button onClick={onContinue} className="continue-btn">
          Continue Shopping
        </button>
      </div>

      <style jsx>{`
        .success-container {
          max-width: 700px;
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

        .order-details, .next-steps, .service-request-info {
          text-align: left;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .order-details h3, .next-steps h3 {
          color: #2c3e50;
          margin: 0 0 1rem 0;
          text-align: center;
        }

        .service-request-info h4 {
          color: #2c3e50;
          margin: 0 0 1rem 0;
          text-align: center;
        }

        .service-request-info.warning {
          background: #fff3cd;
          border: 1px solid #ffeaa7;
        }

        .service-request-info p {
          color: #6c757d;
          line-height: 1.6;
          margin: 0;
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
          word-break: break-all;
        }

        .value.amount {
          color: #28a745;
          font-weight: 700;
          font-size: 1.2rem;
        }

        .next-steps ul {
          margin: 0;
          padding-left: 1.5rem;
        }

        .next-steps li {
          color: #6c757d;
          margin-bottom: 0.75rem;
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