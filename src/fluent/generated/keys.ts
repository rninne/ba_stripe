import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'auto-create-cmdb-ci': {
                        table: 'sys_script'
                        id: 'f4e8651187424a3698615b4856b3c003'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '5acd0a9688204f7b8aadd5b703bb5275'
                    }
                    'cable-1': {
                        table: 'x_snc_isp_hardware_catalog'
                        id: '7052fec9fa8948b6b421f1c6de68a98b'
                    }
                    'hardware-portal': {
                        table: 'sys_ui_page'
                        id: 'ac2a9b0999f749d8ab0742a2ad8ed9de'
                    }
                    'modem-1': {
                        table: 'x_snc_isp_hardware_catalog'
                        id: '18db8bfdb4004eb282093a1e0c8dcd56'
                    }
                    'modem-2': {
                        table: 'x_snc_isp_hardware_catalog'
                        id: '5d376dc95bd5444992df64a55a93d6ac'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'ef0473389b5b4020bced57a4e2a764d0'
                    }
                    'router-1': {
                        table: 'x_snc_isp_hardware_catalog'
                        id: '57d424dbc1d84641b1b224d7edf3e42b'
                    }
                    'router-2': {
                        table: 'x_snc_isp_hardware_catalog'
                        id: 'd306c63dffcf4a76bd8fda43fad820a3'
                    }
                    'settop-1': {
                        table: 'x_snc_isp_hardware_catalog'
                        id: '57b96270fd704d01883f9331bfa3f94e'
                    }
                    'src_server_cmdb-automation_js': {
                        table: 'sys_module'
                        id: 'd6dac98696d44232aad8d65fb69f77be'
                    }
                    'x_snc_isp_hardware/main': {
                        table: 'sys_ux_lib_asset'
                        id: '36f916087e85400ba8a67751d3e7508a'
                    }
                    'x_snc_isp_hardware/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '6f57820c1f7c42a886a718498ceaf92b'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '0bf092dab6064b6cbffb2d9659f64e4e'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'retail_price'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '11663c4b57704504bd246b1b70c7cd6f'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'specifications'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21ba06c860044cdf8da507627d568d27'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'device_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '24c7b43aa14a4fb0af1bd8a974664aee'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'price'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '293de406aa1d4d29981ea4cc4bd0dfc7'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'image_url'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '335b0493857641efb136f71615b9468a'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'device_type'
                            value: 'router'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ff8809197b84b9586a3fb6fd5f91f4f'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b5adb6c95594016be4098a6ad65c58a'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c0f2073787e4d1d83d38b99a967a7cf'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'compatibility'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5bac76a9e5b646ff93732c530579e8d9'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'device_type'
                            value: 'set_top_box'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5bda3f49a6a847989a6cd140ca28283b'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d4043f76c8c409f886c809bd547c99c'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'retail_price'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6eb423360bc5479b85a4041c6ef23852'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'device_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '743c73769d0544d8bba33cd4a8c9453d'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7f27272d3aa64e4eb20cc37612f3b6a7'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'available'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8b4db66ae1d940e1b40dfab223bbd62f'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'specifications'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a225c83e97d44078bcd4e32d1db703e9'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'device_type'
                            value: 'cable'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b09b1471246047f7845a7e180b5e8f87'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b0efe6ca1d974083829d16686232d9db'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd3cc1f3b18d4621a7d4c09686766d72'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'image_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cfa410cf92d14e1eb1cbea4dec08bcbe'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'price'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd09184bbec0d4c329738081c04b32f82'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'device_type'
                            value: 'modem'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd337437c77cc480da9a228a2537dd264'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'available'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd7be8d83d0b64349be558048a910f61e'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df85a9aebb364bc1b244697e441c433e'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'compatibility'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e34d30ca67b6497fada98d8d6d326d06'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e3f08ed778d4483f85bed9551c4daa32'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'faff003768a7489682294ef1a2d10a3b'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff88aa05fbd541a2be6f110f097478a5'
                        key: {
                            name: 'x_snc_isp_hardware_catalog'
                            element: 'device_type'
                            value: 'other'
                        }
                    },
                ]
            }
        }
    }
}
