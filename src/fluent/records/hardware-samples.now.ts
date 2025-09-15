import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample hardware catalog records for ISP replacement devices
export const modem1 = Record({
    $id: Now.ID['modem-1'],
    table: 'x_snc_isp_hardware_catalog',
    data: {
        name: 'ARRIS SURFboard SB8200',
        model: 'SB8200',
        device_type: 'modem',
        description: 'DOCSIS 3.1 Cable Modem - Gigabit Internet speeds up to 2 Gbps',
        price: 149.99,
        retail_price: 179.99,
        available: true,
        specifications: 'DOCSIS 3.1, 32x8 channel bonding, Gigabit Ethernet port, IPv4 and IPv6 support',
        compatibility: 'Compatible with most major cable internet providers'
    }
})

export const router1 = Record({
    $id: Now.ID['router-1'],
    table: 'x_snc_isp_hardware_catalog',
    data: {
        name: 'NETGEAR Nighthawk AC1900',
        model: 'R7000',
        device_type: 'router',
        description: 'Dual Band WiFi Gigabit Router with Beamforming+ technology',
        price: 129.99,
        retail_price: 149.99,
        available: true,
        specifications: 'AC1900 WiFi (600+1300 Mbps), 1GHz dual core processor, 3 external antennas',
        compatibility: 'Works with any internet service provider'
    }
})

export const setTopBox1 = Record({
    $id: Now.ID['settop-1'],
    table: 'x_snc_isp_hardware_catalog',
    data: {
        name: 'Digital HD Receiver',
        model: 'DHD-100',
        device_type: 'set_top_box',
        description: 'High Definition Digital Cable Receiver with DVR capability',
        price: 89.99,
        retail_price: 119.99,
        available: true,
        specifications: '1080p HD output, HDMI and component outputs, USB recording capability',
        compatibility: 'Compatible with digital cable TV services'
    }
})

export const cable1 = Record({
    $id: Now.ID['cable-1'],
    table: 'x_snc_isp_hardware_catalog',
    data: {
        name: 'Coaxial Cable RG6 - 25ft',
        model: 'RG6-25',
        device_type: 'cable',
        description: 'High-quality RG6 coaxial cable for cable internet and TV connections',
        price: 19.99,
        retail_price: 24.99,
        available: true,
        specifications: '75 Ohm impedance, quad-shielded, weatherproof connectors',
        compatibility: 'Standard coaxial connections for cable modems and set-top boxes'
    }
})

export const modem2 = Record({
    $id: Now.ID['modem-2'],
    table: 'x_snc_isp_hardware_catalog',
    data: {
        name: 'Motorola MB7621',
        model: 'MB7621',
        device_type: 'modem',
        description: 'DOCSIS 3.0 Cable Modem - Approved for Xfinity, Cox, Spectrum',
        price: 79.99,
        retail_price: 99.99,
        available: true,
        specifications: 'DOCSIS 3.0, 24x8 channel bonding, Gigabit Ethernet, IPv4 and IPv6',
        compatibility: 'Certified for major cable providers including Xfinity, Cox, Spectrum'
    }
})

export const router2 = Record({
    $id: Now.ID['router-2'],
    table: 'x_snc_isp_hardware_catalog',
    data: {
        name: 'TP-Link Archer AX21',
        model: 'AX1800',
        device_type: 'router',
        description: 'WiFi 6 Router with next-gen 802.11ax technology',
        price: 99.99,
        retail_price: 119.99,
        available: true,
        specifications: 'AX1800 WiFi 6, 1.5 GHz triple-core processor, OFDMA technology',
        compatibility: 'Universal compatibility with all internet service providers'
    }
})