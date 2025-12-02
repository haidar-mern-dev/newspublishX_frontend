import { Box, Container } from '@mui/material';
import { Trash2 } from 'lucide-react'; // Import Trash2 icon
import React, { useState } from 'react';

import Header from '../../components/common/Header';
import TableComponent from '../../components/common/TableComponent';
import * as UiComponents from '../../components/ui';

const IssueNumberManagement = () => {
  const [breadcrumbs, setBreadcrumps] = useState([
    { label: 'Dashboard', to: '/administrator' },
    { label: 'claro job management', to: '/claro_job_panel' },
  ]);

  // Dummy data for the table
  const tableData = [
    {
      npId: '1',
      claroJobId: 'CJ001',
      clientId: 'C001',
      date: '2022-01-01 10:00:00',
      action: 'delete',
    },
    {
      npId: '2',
      claroJobId: 'CJ002',
      clientId: 'C002',
      date: '2022-01-02 12:00:00',
      action: 'delete',
    },
    {
      npId: '3',
      claroJobId: 'CJ003',
      clientId: 'C003',
      date: '2022-01-03 14:00:00',
      action: 'delete',
    },
  ];

  // Function to handle the delete action
  const handleDelete = (id) => {
    console.log('Delete clicked for ID:', id);
  };

  const handleBack = () => {
    console.log('Go back');
  };

  return (
    <>
      <Header
        title="Claro Job Management"
        breadcrumbs={breadcrumbs}
        isBackButton={true}
        onBackClick={handleBack}
      ></Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <Box sx={{ padding: 2 }}>
          <Box sx={{ marginTop: 2 }}>
            <TableComponent
              columns={[
                { label: 'NP ID', key: 'npId' },
                { label: 'Claro Job ID', key: 'claroJobId' },
                { label: 'Client ID', key: 'clientId' },
                { label: 'Creation Date and Time', key: 'date' },
                {
                  label: 'Action',
                  key: 'action',
                  render: (item) => (
                    <UiComponents.CustomIconButton
                      aria-label="delete"
                      onClick={() => handleDelete(item.npId)}
                    >
                      <Trash2 size={20} color="red" />
                    </UiComponents.CustomIconButton>
                  ),
                },
              ]}
              data={tableData}
              hasCheckbox={false}
              hasAction={false}
              onDelete={handleDelete}
            />
          </Box>
        </Box>
      </Container>
    </>
  );
};

export default IssueNumberManagement;
