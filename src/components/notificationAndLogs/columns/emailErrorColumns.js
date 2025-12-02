export const columns = [
    {
        label: 'Email ID', key: 'eel_mail_id', type: 'text',
        render: (value) => value?.eel_mail_id || 'N/A'
    },
    { label: 'Email Subject', key: 'eel_mail_title', type: 'text', render: (value) => value?.eel_mail_title || 'N/A' },
    { label: 'From', key: 'eel_mail_from', type: 'text', render: (value) => value?.eel_mail_from || 'N/A' },
    { label: 'To', key: 'eel_mail_to', type: 'text', render: (value) => value?.eel_mail_to || 'N/A' },
    { label: 'Date Created', key: 'eel_date_created', type: 'text', render: (value) => value?.eel_date_created || 'N/A' },
];