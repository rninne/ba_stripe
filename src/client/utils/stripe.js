// Stripe.js utilities for embedded checkout

let stripePromise = null;

export async function getStripe(service) {
  if (!stripePromise) {
    const { loadStripe } = await import('@stripe/stripe-js');
    
    // Get publishable key from service (now just returns a string constant)
    const publishableKey = service.getStripePublishableKey();
    
    // Validate key format
    if (!publishableKey || (!publishableKey.startsWith('pk_test_') && !publishableKey.startsWith('pk_live_'))) {
      throw new Error('Invalid Stripe publishable key. Please update the key in HardwareService.js');
    }
    
    stripePromise = loadStripe(publishableKey);
  }
  
  return stripePromise;
}

// Reset Stripe instance (useful for testing or key changes)
export function resetStripe() {
  stripePromise = null;
}