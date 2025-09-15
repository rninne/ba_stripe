import '@servicenow/sdk/global'
import { RestApi } from '@servicenow/sdk/core'

RestApi({
    $id: Now.ID['checkout_api'],
    name: 'ISP Hardware Checkout API',
    service_id: 'isp_hardware_checkout',
    short_description: 'REST API for Stripe embedded checkout integration',
    active: true,
    routes: [
        {
            $id: Now.ID['create_session_route'],
            name: 'Create Checkout Session',
            method: 'POST',
            path: '/create-session',
            script: Now.include('../../server/checkout-session-create.js'),
            short_description: 'Creates a new Stripe embedded checkout session'
        },
        {
            $id: Now.ID['session_status_route'],
            name: 'Get Session Status',
            method: 'GET', 
            path: '/session-status',
            script: Now.include('../../server/checkout-session-status.js'),
            short_description: 'Retrieves the status of a Stripe checkout session'
        }
    ]
})