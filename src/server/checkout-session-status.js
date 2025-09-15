// GET /api/x_snc_isp_hardware/checkout/session-status?session_id=xxx
(function process(request, response) {
    try {
        const sessionId = request.queryParams.session_id;
        
        if (!sessionId) {
            response.setStatus(400);
            response.setBody({
                error: 'session_id query parameter is required'
            });
            return;
        }
        
        // Initialize Stripe API
        const stripeAPI = new x_snc_isp_hardware.StripeServerAPI();
        
        // Get session status from Stripe
        const session = stripeAPI.getSessionStatus(sessionId);
        
        // Prepare response data
        const responseData = {
            status: session.status,
            customer_email: session.customer_details ? session.customer_details.email : null,
            amount_total: session.amount_total,
            payment_intent: session.payment_intent,
            session_id: session.id
        };
        
        // If payment is complete and we haven't created a service request yet, create one
        if (session.status === 'complete' && session.metadata && session.metadata.create_request !== 'false') {
            try {
                // Check if service request already exists for this session
                const existingRequest = new GlideRecord('sc_request');
                existingRequest.addQuery('u_stripe_session_id', sessionId);
                existingRequest.query();
                
                if (!existingRequest.next()) {
                    // Parse customer info and cart from metadata
                    const customerInfo = session.metadata.customer_info ? JSON.parse(session.metadata.customer_info) : {};
                    const cartItems = session.metadata.cart_items ? JSON.parse(session.metadata.cart_items) : [];
                    
                    // Create service request
                    const serviceRequest = stripeAPI.createServiceRequest(session, customerInfo, cartItems);
                    responseData.service_request = serviceRequest;
                    
                    gs.info('Service request created for session: ' + sessionId);
                } else {
                    // Return existing service request info
                    responseData.service_request = {
                        sys_id: existingRequest.getUniqueValue(),
                        number: existingRequest.getDisplayValue('number'),
                        state: existingRequest.getDisplayValue('state')
                    };
                }
            } catch (error) {
                gs.error('Error creating service request for session ' + sessionId + ': ' + error.message);
                responseData.service_request_error = error.message;
            }
        }
        
        response.setStatus(200);
        response.setBody(responseData);
        
    } catch (error) {
        gs.error('Get session status error: ' + error.message);
        response.setStatus(500);
        response.setBody({
            error: 'Failed to get session status: ' + error.message
        });
    }
})(request, response);