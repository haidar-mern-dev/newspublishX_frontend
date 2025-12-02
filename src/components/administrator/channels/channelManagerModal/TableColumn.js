export const cropColumns = [
  {
    label: 'Label',
    key: 'ics_label',
    type: 'text',
    render: (value) => value?.ics_label || 'N/A',
  },
  {
    label: 'Width',
    key: 'ics_width',
    type: 'text',
    render: (value) => value?.ics_width || 'N/A',
  },
  {
    label: 'Height',
    key: 'ics_height',
    type: 'text',
    render: (value) => value?.ics_height || 'N/A',
  },
  {
    label: 'Is Default',
    key: 'ics_is_default',
    type: 'text',
    render: (value) => value?.ics_is_default ? 'True' : 'False',
  },
];

