import { Box } from '@mui/material';

import TableComponent from "../common/TableComponent"

const Logs = () => {
  // Dummy data for the logs table
  const tableData = [
    {
      fileDate: '2025-04-01 10:00:00',
      fileName: 'log1.txt',
    },
    {
      fileDate: '2025-04-02 14:15:00',
      fileName: 'log2.txt',
    },
    {
      fileDate: '2025-04-03 09:30:00',
      fileName: 'log3.txt',
    },
    {
      fileDate: '2025-04-04 16:45:00',
      fileName: 'log4.txt',
    },
    {
      fileDate: '2025-04-05 11:20:00',
      fileName: 'log5.txt',
    },
    {
      fileDate: '2025-04-06 12:50:00',
      fileName: 'log6.txt',
    },
  ];

  // Column configuration
  const columns = [
    {
      label: 'File Date',
      key: 'fileDate',
      type: 'text',
    },
    {
      label: 'File Name',
      key: 'fileName',
      type: 'text',
    },
  ];

  return (
    <Box sx={{ padding: 3 }}>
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

export default Logs;
