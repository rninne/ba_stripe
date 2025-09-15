import '@servicenow/sdk/global'
import { Table, StringColumn, DecimalColumn, BooleanColumn } from '@servicenow/sdk/core'

// Create hardware catalog table for ISP replacement devices
export const x_snc_isp_hardware_catalog = Table({
    name: 'x_snc_isp_hardware_catalog',
    label: 'Hardware Catalog',
    schema: {
        name: StringColumn({ 
            label: 'Device Name', 
            maxLength: 100, 
            mandatory: true 
        }),
        model: StringColumn({ 
            label: 'Model Number', 
            maxLength: 80 
        }),
        device_type: StringColumn({
            label: 'Device Type',
            maxLength: 40,
            choices: {
                modem: { label: 'Modem', sequence: 0 },
                router: { label: 'Router', sequence: 1 },
                cable: { label: 'Cable', sequence: 2 },
                set_top_box: { label: 'Set-Top Box', sequence: 3 },
                other: { label: 'Other Equipment', sequence: 4 }
            },
            dropdown: 'dropdown_with_none'
        }),
        description: StringColumn({ 
            label: 'Description', 
            maxLength: 500 
        }),
        price: DecimalColumn({ 
            label: 'Price (USD)', 
            mandatory: true 
        }),
        retail_price: DecimalColumn({ 
            label: 'Retail Price (USD)' 
        }),
        available: BooleanColumn({ 
            label: 'Available for Order', 
            default: true 
        }),
        image_url: StringColumn({ 
            label: 'Product Image URL', 
            maxLength: 255 
        }),
        specifications: StringColumn({ 
            label: 'Technical Specifications', 
            maxLength: 1000 
        }),
        compatibility: StringColumn({ 
            label: 'Service Compatibility', 
            maxLength: 255 
        })
    },
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    accessible_from: 'public',
    extensible: false
})