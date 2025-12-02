import dayjs from "dayjs";

export const columns = [
    {
        label: 'Users', key: 'role', type: 'text',
        render: (value) => value?.role?.Name || 'N/A'
    },
    { label: 'IP', key: 'pl_user_ip', type: 'text', render: (value) => value?.pl_user_ip || 'N/A' },
    { label: 'Date', key: 'pl_date_created', type: 'text', render: (value) => dayjs(value?.pl_date_created).format('DD/MM/YYYY') || 'N/A' },
    { label: 'OS', key: 'pl_os', type: 'text', render: (value) => value?.pl_os || 'N/A' },
    { label: 'Os Version', key: 'pl_os_ver', type: 'text', render: (value) => value?.pl_os_ver || 'N/A' },
    { label: 'Application', key: 'pl_app', type: 'text', render: (value) => value?.pl_app || 'N/A' },
    { label: 'Application Version', key: 'pl_app_ver', type: 'text', render: (value) => value?.pl_app_ver || 'N/A' },
    { label: 'Plugin Version', key: 'pl_plugin_ver', type: 'text', render: (value) => value?.pl_plugin_ver || 'N/A' },
];