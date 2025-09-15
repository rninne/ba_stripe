import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { createCMDBRecord } from '../../server/cmdb-automation.js'

// Business rule to automatically create CMDB CIs when hardware orders are fulfilled
export const autoCreateCMDBCI = BusinessRule({
    $id: Now.ID['auto-create-cmdb-ci'],
    name: 'Auto Create CMDB CI for Hardware Orders',
    table: 'sc_request',
    when: 'after',
    action: ['update'],
    script: createCMDBRecord,
    order: 100,
    active: true,
    condition: "current.u_order_total.changes() || current.state.changes()",
    description: 'Automatically creates CMDB Configuration Items when hardware replacement requests are fulfilled'
})