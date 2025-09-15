export class HardwareService {
  constructor() {
    this.catalogTable = "x_snc_isp_hardware_catalog";
    this.requestTable = "sc_request";
  }

  async getCatalog() {
    try {
      const response = await fetch(`/api/now/table/${this.catalogTable}?sysparm_display_value=all&sysparm_query=available=true^ORDERBYname`, {
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch catalog');
      }
      
      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching catalog:', error);
      throw error;
    }
  }

  async createServiceRequest(orderData) {
    try {
      const requestData = {
        short_description: `Hardware Replacement Order - ${orderData.items.length} item(s)`,
        description: this.buildOrderDescription(orderData),
        state: '1', // Open
        priority: '3', // Moderate
        requested_for: orderData.customer_info.user_id || 'guest',
        u_order_total: orderData.total.toString(),
        u_payment_status: 'paid',
        u_payment_id: orderData.payment_intent_id
      };

      const response = await fetch(`/api/now/table/${this.requestTable}?sysparm_display_value=all`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(requestData)
      });

      if (!response.ok) {
        throw new Error('Failed to create service request');
      }

      const { result } = await response.json();
      return result;
    } catch (error) {
      console.error('Error creating service request:', error);
      throw error;
    }
  }

  buildOrderDescription(orderData) {
    let description = `Hardware Replacement Order\n\n`;
    description += `Customer Information:\n`;
    description += `Name: ${orderData.customer_info.name}\n`;
    description += `Email: ${orderData.customer_info.email}\n`;
    description += `Phone: ${orderData.customer_info.phone}\n`;
    description += `Address: ${orderData.customer_info.address}\n\n`;
    
    description += `Items Ordered:\n`;
    orderData.items.forEach(item => {
      description += `- ${item.name} (${item.model}) - Qty: ${item.quantity} - $${item.price} each\n`;
    });
    
    description += `\nTotal Amount: $${orderData.total.toFixed(2)}\n`;
    description += `Payment ID: ${orderData.payment_intent_id}\n`;
    description += `Order Date: ${new Date().toLocaleString()}`;
    
    return description;
  }

  async processPayment(paymentData) {
    // In a real implementation, this would integrate with Stripe
    // For now, we'll simulate a successful payment
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          payment_intent_id: 'pi_' + Math.random().toString(36).substr(2, 9),
          amount: paymentData.amount
        });
      }, 2000);
    });
  }
}