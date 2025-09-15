export class HardwareService {
  constructor() {
    this.catalogTable = "x_snc_isp_hardware_catalog";
    this.checkoutApiBase = "/api/x_snc_isp_hardware/isp_hardware_checkout";
  }

  // Stripe publishable key - replace with your actual test key
  getStripePublishableKey() {
    return 'pk_test_51S7Pc33JUtY4pJz9muj0Dg0vdQzdOqRXV4NHDHVjqoyuRVGaLNct0OULG14KjRyN2iodb5eVenM0hjmR6EfajPIw00SZ3jWpnk';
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

  // Create Stripe embedded checkout session
  async createCheckoutSession(sessionData) {
    try {
      const response = await fetch(`${this.checkoutApiBase}/create-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify(sessionData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create checkout session');
      }
      return await response.json();
    } catch (error) {
      console.error('Error creating checkout session:', error);
      throw error;
    }
  }

  // Get checkout session status
  async getSessionStatus(sessionId) {
    try {
      const response = await fetch(`${this.checkoutApiBase}/session-status?session_id=${sessionId}`, {
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get session status');
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting session status:', error);
      throw error;
    }
  }

  // Build cart items for Stripe
  buildStripeLineItems(cart) {
    return cart.map(item => ({
      name: item.name + (item.model ? ` (${item.model})` : ''),
      price: parseFloat(item.price),
      quantity: item.quantity
    }));
  }

  // Build return URL for embedded checkout
  buildReturnUrl() {
    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}#success?session_id={CHECKOUT_SESSION_ID}`;
  }

  // Legacy method for backward compatibility (not used in embedded flow)
  async processPayment(paymentData) {
    console.warn('processPayment is deprecated - use createCheckoutSession instead');
    return {
      success: false,
      error: 'Use embedded checkout flow instead'
    };
  }

  // Legacy method for backward compatibility (not used in embedded flow)
  async createServiceRequest(orderData) {
    console.warn('createServiceRequest is handled automatically by session-status endpoint');
    return {
      error: 'Service request creation is handled automatically after payment completion'
    };
  }
}