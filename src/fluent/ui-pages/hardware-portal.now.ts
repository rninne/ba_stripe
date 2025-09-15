import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import hardwarePortal from '../../client/index.html'

// Customer-facing hardware replacement portal
export const hardware_portal = UiPage({
    $id: Now.ID['hardware-portal'],
    name: 'ISP Hardware Portal',
    endpoint: 'x_snc_isp_hardware_portal.do',
    html: hardwarePortal,
    direct: true,
    category: 'general'
})