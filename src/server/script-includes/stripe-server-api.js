var StripeServerAPI = Class.create();
StripeServerAPI.prototype = {
    initialize: function() {
    },

    // Get Stripe configuration from system properties
    getStripeConfig: function() {
        const secretKey = gs.getProperty('x_snc_isp_hardware.stripe_secret_key');
        const paymentMode = gs.getProperty('x_snc_isp_hardware.payment_mode', 'test');
        
        if (!secretKey || secretKey === 'sk_test_replace_with_your_stripe_secret_key') {
            throw new Error('Stripe secret key not configured. Please set x_snc_isp_hardware.stripe_secret_key system property.');
        }
        
        // Validate key matches mode
        const isTestKey = secretKey.startsWith('sk_test_');
        const isLiveMode = paymentMode === 'live';
        
        if (isLiveMode && isTestKey) {
            throw new Error('Test Stripe key detected but payment mode is set to live. Please use a live key or switch mode to test.');
        }
        
        if (!isLiveMode && !isTestKey) {
            gs.warn('Live Stripe key detected but payment mode is set to test. Consider switching to test key for development.');
        }
        
        return {
            secretKey: secretKey,
            paymentMode: paymentMode
        };
    },
    
    // Make HTTP request to Stripe API
    callStripeAPI: function(endpoint, method, data) {
        const config = this.getStripeConfig();
        const url = 'https://api.stripe.com/v1/' + endpoint;
        
        try {
            const request = new sn_ws.RESTMessageV2();
            request.setEndpoint(url);
            request.setHttpMethod(method);
            
            // Set Stripe authentication header
            request.setRequestHeader('Authorization', 'Bearer ' + config.secretKey);
            request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
            
            // Convert data object to URL-encoded string for Stripe API
            if (data && method !== 'GET') {
                const formData = Object.keys(data).map(key => {
                    if (typeof data[key] === 'object') {
                        // Handle nested objects (like line_items)
                        return Object.keys(data[key]).map(subKey => 
                            encodeURIComponent(key + '[' + subKey + ']') + '=' + encodeURIComponent(data[key][subKey])
                        ).join('&');
                    }
                    return encodeURIComponent(key) + '=' + encodeURIComponent(data[key]);
                }).join('&');
                
                request.setRequestBody(formData);
            }
            
            const response = request.execute();
            const statusCode = response.getStatusCode();
            const responseBody = response.getBody();
            
            if (statusCode >= 200 && statusCode < 300) {
                return JSON.parse(responseBody);
            } else {
                const errorData = JSON.parse(responseBody);
                throw new Error('Stripe API Error: ' + errorData.error.message);
            }
            
        } catch (error) {
            gs.error('Stripe API call failed: ' + error.message);
            throw error;
        }
    },
    
    // Create embedded checkout session
    createCheckoutSession: function(sessionData) {
        const stripeSessionData = {
            'ui_mode': 'embedded',
            'mode': 'payment',
            'return_url': sessionData.return_url
        };
        
        // Add line items
        sessionData.line_items.forEach((item, index) => {
            stripeSessionData['line_items[' + index + '][price_data][currency]'] = 'usd';
            stripeSessionData['line_items[' + index + '][price_data][product_data][name]'] = item.name;
            stripeSessionData['line_items[' + index + '][price_data][unit_amount]'] = Math.round(item.price * 100); // Convert to cents
            stripeSessionData['line_items[' + index + '][quantity]'] = item.quantity;
        });
        
        // Add customer information if provided
        if (sessionData.customer_email) {
            stripeSessionData['customer_email'] = sessionData.customer_email;
        }
        
        // Add metadata
        if (sessionData.metadata) {
            Object.keys(sessionData.metadata).forEach(key => {
                stripeSessionData['metadata[' + key + ']'] = sessionData.metadata[key];
            });
        }
        
        return this.callStripeAPI('checkout/sessions', 'POST', stripeSessionData);
    },
    
    // Retrieve session status
    getSessionStatus: function(sessionId) {
        return this.callStripeAPI('checkout/sessions/' + sessionId, 'GET');
    },
    
    // Create service request after successful payment
    createServiceRequest: function(sessionData, customerInfo, cartItems) {
        try {
            const requestData = {
                short_description: 'Hardware Replacement Order - Session: ' + sessionData.id,
                description: this.buildOrderDescription(sessionData, customerInfo, cartItems),
                state: '1', // Open
                priority: '3', // Moderate
                requested_for: customerInfo.user_id || 'guest',
                u_order_total: (sessionData.amount_total / 100).toString(), // Convert from cents
                u_payment_status: 'paid',
                u_payment_id: sessionData.payment_intent,
                u_stripe_session_id: sessionData.id
            };

            const gr = new GlideRecord('sc_request');
            Object.keys(requestData).forEach(key => {
                if (gr.isValidField(key)) {
                    gr.setValue(key, requestData[key]);
                }
            });
            
            const sysId = gr.insert();
            
            if (sysId) {
                gs.info('Service request created successfully: ' + gr.getDisplayValue('number'));
                return {
                    sys_id: sysId,
                    number: gr.getDisplayValue('number'),
                    state: gr.getDisplayValue('state')
                };
            } else {
                throw new Error('Failed to create service request');
            }
            
        } catch (error) {
            gs.error('Error creating service request: ' + error.message);
            throw error;
        }
    },
    
    // Helper function to build order description
    buildOrderDescription: function(sessionData, customerInfo, cartItems) {
        let description = 'Hardware Replacement Order\\n\\n';
        description += 'Customer Information:\\n';
        description += 'Name: ' + (customerInfo.name || 'N/A') + '\\n';
        description += 'Email: ' + (sessionData.customer_details ? sessionData.customer_details.email : customerInfo.email || 'N/A') + '\\n';
        description += 'Phone: ' + (customerInfo.phone || 'N/A') + '\\n';
        description += 'Address: ' + (customerInfo.address || 'N/A') + '\\n\\n';
        
        if (cartItems && cartItems.length > 0) {
            description += 'Items Ordered:\\n';
            cartItems.forEach(item => {
                description += '- ' + item.name + ' (Qty: ' + item.quantity + ') - $' + item.price + ' each\\n';
            });
        }
        
        description += '\\nTotal Amount: $' + (sessionData.amount_total / 100).toFixed(2) + '\\n';
        description += 'Stripe Session ID: ' + sessionData.id + '\\n';
        description += 'Payment Intent: ' + sessionData.payment_intent + '\\n';
        description += 'Order Date: ' + new Date().toLocaleString();
        
        return description;
    },

    type: 'StripeServerAPIs'
};