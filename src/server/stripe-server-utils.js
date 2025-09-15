import Stripe from 'stripe';
import { gs } from '@servicenow/glide';

/**
 * Server-side Stripe utilities for ISP Hardware Portal
 * This module uses the full Stripe Node.js SDK for server-side operations
 */

export class StripeServerService {
    constructor() {
        this.stripe = null;
        this.initializeStripe();
    }

    async initializeStripe() {
        try {
            // Get the secret key from system properties
            const secretKey = await this.getStripeSecretKey();
            if (secretKey) {
                this.stripe = new Stripe(secretKey);
                gs.info('Stripe server service initialized successfully');
            }
        } catch (error) {
            gs.error('Failed to initialize Stripe server service: ' + error.message);
        }
    }

    async getStripeSecretKey() {
        try {
            // In production, you'd fetch this from a secure system property
            // For demo purposes, using a placeholder
            const gr = new GlideRecord('sys_properties');
            gr.addQuery('name', 'x_snc_isp_hardware.stripe_secret_key');
            gr.query();
            
            if (gr.next()) {
                return gr.getValue('value');
            }
            
            // Fallback - you should create this system property
            gs.warn('Stripe secret key not found in system properties');
            return null;
        } catch (error) {
            gs.error('Error fetching Stripe secret key: ' + error.message);
            return null;
        }
    }

    /**
     * Verify a Stripe checkout session
     * @param {string} sessionId - The Stripe checkout session ID
     * @returns {Object} Session details or null if verification fails
     */
    async verifyCheckoutSession(sessionId) {
        try {
            if (!this.stripe) {
                await this.initializeStripe();
            }

            if (!this.stripe) {
                throw new Error('Stripe not initialized - check secret key configuration');
            }

            const session = await this.stripe.checkout.sessions.retrieve(sessionId, {
                expand: ['line_items', 'payment_intent']
            });

            gs.info('Stripe session verified: ' + sessionId);
            return {
                id: session.id,
                customer_email: session.customer_email,
                amount_total: session.amount_total,
                currency: session.currency,
                payment_status: session.payment_status,
                payment_intent_id: session.payment_intent?.id,
                metadata: session.metadata,
                line_items: session.line_items.data
            };

        } catch (error) {
            gs.error('Error verifying Stripe session ' + sessionId + ': ' + error.message);
            return null;
        }
    }

    /**
     * Create a refund for a payment
     * @param {string} paymentIntentId - The Stripe payment intent ID
     * @param {number} amount - Amount to refund in cents (optional, full refund if not specified)
     * @param {string} reason - Reason for refund
     * @returns {Object} Refund details or null if failed
     */
    async createRefund(paymentIntentId, amount = null, reason = 'requested_by_customer') {
        try {
            if (!this.stripe) {
                await this.initializeStripe();
            }

            if (!this.stripe) {
                throw new Error('Stripe not initialized');
            }

            const refundData = {
                payment_intent: paymentIntentId,
                reason: reason
            };

            if (amount) {
                refundData.amount = amount;
            }

            const refund = await this.stripe.refunds.create(refundData);

            gs.info('Stripe refund created: ' + refund.id + ' for payment: ' + paymentIntentId);
            return {
                id: refund.id,
                amount: refund.amount,
                currency: refund.currency,
                status: refund.status,
                reason: refund.reason
            };

        } catch (error) {
            gs.error('Error creating Stripe refund for ' + paymentIntentId + ': ' + error.message);
            return null;
        }
    }

    /**
     * Get customer payment methods
     * @param {string} customerId - Stripe customer ID
     * @returns {Array} List of payment methods
     */
    async getCustomerPaymentMethods(customerId) {
        try {
            if (!this.stripe) {
                await this.initializeStripe();
            }

            if (!this.stripe) {
                throw new Error('Stripe not initialized');
            }

            const paymentMethods = await this.stripe.paymentMethods.list({
                customer: customerId,
                type: 'card'
            });

            return paymentMethods.data.map(pm => ({
                id: pm.id,
                brand: pm.card.brand,
                last4: pm.card.last4,
                exp_month: pm.card.exp_month,
                exp_year: pm.card.exp_year
            }));

        } catch (error) {
            gs.error('Error fetching payment methods for customer ' + customerId + ': ' + error.message);
            return [];
        }
    }
}

/**
 * Utility functions for server-side Stripe operations
 */

export function verifyStripeCheckoutSession(sessionId) {
    const stripeService = new StripeServerService();
    return stripeService.verifyCheckoutSession(sessionId);
}

export function createStripeRefund(paymentIntentId, amount, reason) {
    const stripeService = new StripeServerService();
    return stripeService.createRefund(paymentIntentId, amount, reason);
}