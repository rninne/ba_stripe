import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['stripe_server_api'],
    name: 'StripeServerAPI',
    script: Now.include('../../server/script-includes/stripe-server-api.js'),
    description: 'Server-side Stripe API integration for embedded checkout sessions',
    active: true,
    apiName: 'x_snc_isp_hardware.StripeServerAPI',
    accessibleFrom: 'package_private',
    clientCallable: false
})