import { Box, Button } from '@mui/material';
import { PenLine, Trash2 } from 'lucide-react';

import TableComponent from '../common/TableComponent';
import * as UiComponents from '../ui';

const Users = () => {
  // Dummy data for the table
  const tableData = [
    {
      userName: 'John Doe',
      email: 'johndoe@example.com',
      role: 'Admin',
    },
    {
      userName: 'Jane Smith',
      email: 'janesmith@example.com',
      role: 'Editor',
    },
    {
      userName: 'Samuel Green',
      email: 'samuelgreen@example.com',
      role: 'Subscriber',
    },
  ];

  // Column configuration for the table
  const columns = [
    {
      label: 'User Name',
      key: 'userName',
      type: 'text',
    },
    {
      label: 'Email',
      key: 'email',
      type: 'text',
    },
    {
      label: 'Role',
      key: 'role',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'actions',
      render: (row) => (
        <>
          <UiComponents.CustomIconButton aria-label="Edit User">
            <PenLine color="#838799" size={18} />
          </UiComponents.CustomIconButton>
          <UiComponents.CustomIconButton
            aria-label="Delete User"
            className="deleteAction"
          >
            <Trash2 color="#FF4953" size={20} />
          </UiComponents.CustomIconButton>
        </>
      ),
    },
  ];

  return (
    <Box sx={{ padding: 3 }}>
      {/* New User Button */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '20px',
        }}
      >
        <Button variant="contained" color="primary">
          New User
        </Button>
      </Box>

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

export default Users;
