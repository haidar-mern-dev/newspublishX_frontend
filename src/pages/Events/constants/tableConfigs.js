import dayjs from 'dayjs';

export const tasksTableColumns = [
  { label: 'Name', key: 'at_name', type: 'text' },
  {
    label: 'Section',
    key: 'at_section',
    type: 'text',
    render: (item) => item?.at_section.SEC_NAME || 'NA',
  },
  {
    label: 'Start Date',
    key: 'at_start_date',
    type: 'text',
    render: (item) => dayjs(item?.at_start_date).format('YYYY-MM-DD HH:mm'),
  },
  {
    label: 'End Date',
    key: 'at_end_date',
    type: 'text',
    render: (item) => dayjs(item?.at_end_date).format('YYYY-MM-DD HH:mm'),
  },
  {
    label: 'Group Name',
    key: 'group',
    type: 'text',
    render: (item) => item.group?.gm_name || 'NA',
  },
  {
    label: 'Status',
    key: 'at_status',
    type: 'text',
    render: (item) => item?.at_status.ts_name || 'NA',
  },
];

export const articlesTableColumns = [
  { label: 'ID', key: 'A_ID', type: 'text' },
  { label: 'Title', key: 'A_TITLE', type: 'text' },
  { label: 'Status', key: 'STA_ID', type: 'text' },
  {
    label: 'Assigned To',
    key: 'A_ASSIGNEDTO',
    type: 'text',
    render: (item) => item.A_ASSIGNEDTO || 'NA',
  },
  {
    label: 'Issue Date',
    key: 'A_ISSUEDATE',
    type: 'text',
    render: (item) => dayjs(item.A_ISSUEDATE).format('YYYY-MM-DD'),
  },
];

export const defaultFormValues = {
  channel_id: '',
  section_id: '',
  subsection_id: '',
  content_type_id: {
    label: 'Story',
    value: 1,
  },
}; 