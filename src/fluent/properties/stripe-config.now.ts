import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

// Stripe Configuration Properties for ISP Hardware Portal

Property({
    $id: Now.ID['stripe_secret_key'],
    name: 'x_snc_isp_hardware.stripe_secret_key',
    type: 'password',
    value: 'sk_test_replace_with_your_stripe_secret_key',
    description: 'Stripe secret key for server-side payment verification and processing. KEEP SECURE!',
    isPrivate: true,
    ignoreCache: false,
    roles: {
        read: ['admin'],
        write: ['admin'],
    },
})

Property({
    $id: Now.ID['stripe_webhook_secret'],
    name: 'x_snc_isp_hardware.stripe_webhook_secret',
    type: 'password',
    value: 'whsec_replace_with_your_webhook_secret_if_needed',
    description: 'Stripe webhook endpoint secret for verifying webhook signatures (optional for basic implementation).',
    isPrivate: true,
    ignoreCache: false,
    roles: {
        read: ['admin'],
        write: ['admin'],
    },
})

Property({
    $id: Now.ID['payment_mode'],
    name: 'x_snc_isp_hardware.payment_mode',
    type: 'choicelist',
    value: 'test',
    description: 'Payment processing mode - test for development, live for production.',
    choices: ['test', 'live'],
    isPrivate: false,
    ignoreCache: false,
    roles: {
        read: ['admin'],
        write: ['admin'],
    },
})