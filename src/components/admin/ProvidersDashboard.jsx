import { Box } from '@mui/material';

import TableComponent from '../common/TableComponent';

const ProvidersDashboard = () => {
  // Dummy data for the Providers Dashboard table
  const tableData = [
    {
      provider: 'Reuters',
      storiesCount: 5969,
      firstStoryReceived: '2025-03-29 00:00:22',
      lastStoryReceived: '2025-04-04 16:14:13',
      status: 'Enabled',
    },
    {
      provider: 'AFP',
      storiesCount: 2833,
      firstStoryReceived: '2025-03-29 00:04:12',
      lastStoryReceived: '2025-04-04 16:12:43',
      status: 'Enabled',
    },
    {
      provider: 'DPA',
      storiesCount: 0,
      firstStoryReceived: '2020-10-09 09:10:13',
      lastStoryReceived: '2020-10-09 09:10:13',
      status: 'Enabled',
    },
    {
      provider: 'NNA',
      storiesCount: 0,
      firstStoryReceived: '0000-00-00 00:00:00',
      lastStoryReceived: '0000-00-00 00:00:00',
      status: 'Enabled',
    },
    {
      provider: 'AP',
      storiesCount: 2416,
      firstStoryReceived: '2025-03-29 00:07:24',
      lastStoryReceived: '2025-04-04 16:14:28',
      status: 'Enabled',
    },
    {
      provider: 'UPI',
      storiesCount: 0,
      firstStoryReceived: '0000-00-00 00:00:00',
      lastStoryReceived: '0000-00-00 00:00:00',
      status: 'Enabled',
    },
    {
      provider: 'Photographers',
      storiesCount: 0,
      firstStoryReceived: '0000-00-00 00:00:00',
      lastStoryReceived: '0000-00-00 00:00:00',
      status: 'Enabled',
    },
    {
      provider: 'Archive',
      storiesCount: 0,
      firstStoryReceived: '0000-00-00 00:00:00',
      lastStoryReceived: '0000-00-00 00:00:00',
      status: 'Enabled',
    },
    {
      provider: 'Reuters_English',
      storiesCount: 0,
      firstStoryReceived: '0000-00-00 00:00:00',
      lastStoryReceived: '0000-00-00 00:00:00',
      status: 'Enabled',
    },
    {
      provider: 'AFP_Graphics',
      storiesCount: 0,
      firstStoryReceived: '2024-01-31 21:00:50',
      lastStoryReceived: '2024-01-31 21:00:50',
      status: 'Enabled',
    },
    {
      provider: 'EPA',
      storiesCount: 0,
      firstStoryReceived: '2020-10-09 09:11:04',
      lastStoryReceived: '2020-10-09 09:11:04',
      status: 'Enabled',
    },
    {
      provider: 'Reuters_Images',
      storiesCount: 26835,
      firstStoryReceived: '2025-03-29 00:00:07',
      lastStoryReceived: '2025-04-04 16:15:21',
      status: 'Enabled',
    },
    {
      provider: 'AFP_Video_English',
      storiesCount: 0,
      firstStoryReceived: '0000-00-00 00:00:00',
      lastStoryReceived: '0000-00-00 00:00:00',
      status: 'Enabled',
    },
    {
      provider: 'DPA_Images',
      storiesCount: 0,
      firstStoryReceived: '2020-06-24 05:29:31',
      lastStoryReceived: '2020-06-24 05:29:31',
      status: 'Enabled',
    },
  ];

  // Columns configuration for the table
  const columns = [
    {
      label: 'Provider',
      key: 'provider',
      type: 'text',
    },
    {
      label: 'Stories Count',
      key: 'storiesCount',
      type: 'number',
    },
    {
      label: 'First Story Received',
      key: 'firstStoryReceived',
      type: 'text',
    },
    {
      label: 'Last Story Received',
      key: 'lastStoryReceived',
      type: 'text',
    },
    {
      label: 'Status',
      key: 'status',
      type: 'text',
    },
  ];

  return (
    <Box sx={{ padding: 3 }}>
      {/* Table Component */}
      <TableComponent
        columns={columns}
        data={tableData}
        hasAction={false}
        hasCheckbox={false}
        hasPagination={false}
      />
    </Box>
  );
};

export default ProvidersDashboard;
