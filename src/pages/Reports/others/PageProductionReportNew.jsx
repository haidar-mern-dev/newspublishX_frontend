import { Box, Container } from '@mui/material';
import { Info } from 'lucide-react';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import PageProductionReportNewFilters from '../../../components/reports/PageProductionReportNewFilters';
import { CustomIconButton, CustomTooltip } from '../../../components/ui';
import { PATHS } from '../../../routes/routePaths';

const PageProductionReportNew = () => {
  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Page Production Report New', to: '' },
  ];

  const columns = [
    {
      label: 'Date',
      key: 'date',
      type: 'text',
    },
    {
      label: 'User',
      key: 'user',
      type: 'text',
    },
    {
      label: 'Page Number',
      key: 'page_no',
      type: 'text',
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
    },
    {
      label: '  Status',
      key: 'channel',
      type: 'text',
    },
    {
      label: 'Time Spent',
      key: 'time_spent',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'action',
      type: 'customHtml',
      render: (value) => (
        <>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <CustomIconButton color="secondary" component="p" variant="text">
              <CustomTooltip title="Info">
                <Info size={14} />
              </CustomTooltip>
            </CustomIconButton>
          </Box>
        </>
      ),
    },
  ];

  const dummyData = [
    {
      date: '2022-01-01',
      user: 'John Doe',
      page_no: '1',
      section: 'Section A',
      channel: 'Active',
      time_spent: '10 minutes',
      action: 'View',
    },
    {
      date: '2022-01-05',
      user: 'Jane Smith',
      page_no: '2',
      section: 'Section B',
      channel: 'Inactive',
      time_spent: '5 minutes',
      action: 'Edit',
    },
    {
      date: '2022-01-10',
      user: 'Bob Johnson',
      page_no: '3',
      section: 'Section C',
      channel: 'Active',
      time_spent: '20 minutes',
      action: 'Delete',
    },
    {
      date: '2022-01-15',
      user: 'Alice Brown',
      page_no: '4',
      section: 'Section D',
      channel: 'Inactive',
      time_spent: '15 minutes',
      action: 'View',
    },
  ];

  return (
    <>
      <Header
        title="Page Production Report New"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <PageProductionReportNewFilters />

          <TableComponent
            columns={columns}
            data={dummyData}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
          />
        </>
      </Container>
    </>
  );
};

export default PageProductionReportNew;
