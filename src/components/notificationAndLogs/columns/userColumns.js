import dayjs from "dayjs";

export const columns = [
    {
        label: 'First Name', key: 'role', type: 'text',
        render: (value) => value?.user?.FIRSTNAME || 'N/A'
    },
    { label: 'Last Name', key: 'page_status', type: 'text', render: (value) => value?.user?.LASTNAME || 'N/A' },
    { label: 'IP', key: 'li_ip', type: 'text', render: (value) => value?.li_ip || 'N/A' },
    { label: 'Time', key: 'page_action', type: 'text', render: (value) => dayjs(value?.li_time).format('DD/MM/YYYY') || 'N/A' },
    { label: 'Type', key: 'page_action', type: 'text', render: (value) => value?.li_type|| 'N/A' },
];