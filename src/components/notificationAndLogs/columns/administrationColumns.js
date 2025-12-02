import dayjs from "dayjs";

export const columns = [
    {
        label: 'User Name', key: 'user', type: 'text',
        render: (value) => value?.user?.name || 'N/A'
    },
    { label: 'IP_Address', key: 'al_ip_address', type: 'text', render: (value) => value?.al_ip_address || 'N/A' },
    { label: 'Date', key: 'al_time_of_change', type: 'text', render: (value) => dayjs(value?.al_time_of_change).format('DD-MM-YYYY') || 'N/A' },
    { label: 'Type', key: 'al_action', type: 'text', render: (value) => value?.al_action || 'N/A' },
    { label: 'Place_Of_Change', key: 'al_action_type', type: 'text', render: (value) => value?.al_action_type || 'N/A' },
    { label: 'Description', key: 'al_description', type: 'text', render: (value) => value?.al_description || 'N/A' },
];