import { gs } from '@servicenow/glide'
import { GlideRecord } from '@servicenow/glide'

export function createCMDBRecord(current, previous) {
    // Only run when request is closed/fulfilled
    if (current.getValue('state') === '3' && previous.getValue('state') !== '3') {
        
        // Parse order items from description
        const description = current.getValue('description') || '';
        const orderLines = description.split('\n');
        
        for (let line of orderLines) {
            if (line.includes('- ') && line.includes('Qty:')) {
                try {
                    // Extract item details from the order line
                    const itemName = line.substring(line.indexOf('- ') + 2, line.indexOf(' ('));
                    const model = line.substring(line.indexOf('(') + 1, line.indexOf(')'));
                    
                    // Create CI record in CMDB
                    const ci = new GlideRecord('cmdb_ci_hardware');
                    ci.initialize();
                    ci.setValue('name', itemName + ' - ' + current.getValue('number'));
                    ci.setValue('model_number', model);
                    ci.setValue('install_status', '1'); // Installed
                    ci.setValue('operational_status', '1'); // Operational
                    ci.setValue('owned_by', current.getValue('requested_for'));
                    ci.setValue('location', current.getValue('requested_for')); // Use customer as location
                    
                    const ciSysId = ci.insert();
                    
                    if (ciSysId) {
                        gs.addInfoMessage('Created CMDB CI: ' + itemName);
                        
                        // Add work note to the request
                        current.work_notes = 'CMDB CI created: ' + itemName + ' (sys_id: ' + ciSysId + ')';
                        current.update();
                    }
                    
                } catch (error) {
                    gs.error('Error creating CMDB CI: ' + error.message);
                }
            }
        }
    }
}