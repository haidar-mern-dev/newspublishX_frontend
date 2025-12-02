import { PATHS } from '../../../../routes/routePaths';

export const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'AD Host', to: PATHS.AD_HOST },
];

export const tableColumns = [
  {
    label: 'Name',
    key: 'name',
    render: (row) => row?.adh_name || 'N/A',
  },
  {
    label: 'Domain',
    key: 'domain',
    render: (row) => row?.adh_domain || 'N/A',
  },
  {
    label: 'Host',
    key: 'host',
    render: (row) => row?.adh_host || 'N/A',
  },
  {
    label: 'Port',
    key: 'port',
    render: (row) => row?.adh_port || 'N/A',
  },
];

