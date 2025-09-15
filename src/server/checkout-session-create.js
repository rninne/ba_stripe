// POST /api/x_snc_isp_hardware/checkout/create-session
(function process(request, response) {
    try {
        // Parse request body
        const requestBody = request.body ? request.body.data : {};
        
        if (!requestBody.line_items || !Array.isArray(requestBody.line_items) || requestBody.line_items.length === 0) {
            response.setStatus(400);
            response.setBody({
                error: 'line_items array is required and must contain at least one item'
            });
            return;
        }
        
        if (!requestBody.return_url) {
            response.setStatus(400);
            response.setBody({
                error: 'return_url is required'
            });
            return;
        }
        
        // Initialize Stripe API
        const stripeAPI = new x_snc_isp_hardware.StripeServerAPI();
        
        // Create checkout session
        const session = stripeAPI.createCheckoutSession({
            line_items: requestBody.line_items,
            return_url: requestBody.return_url,
            customer_email: requestBody.customer_email,
            metadata: requestBody.metadata || {}
        });
        
        // Return client secret for embedded checkout
        response.setStatus(200);
        response.setBody({
            clientSecret: session.client_secret,
            sessionId: session.id
        });
        
    } catch (error) {
        gs.error('Create checkout session error: ' + error.message);
        response.setStatus(500);
        response.setBody({
            error: 'Failed to create checkout session: ' + error.message
        });
    }
})(request, response);