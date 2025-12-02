import { Box, Container } from '@mui/material';
import { Info } from 'lucide-react';
import { useEffect, useState } from 'react';

import Header from 'components/common/Header';

import TableComponent from '../../components/common/TableComponent';
import PageProductionReportFilters from '../../components/reports/PageProductionReportFilters';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const PageProductionReport = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Page Production Report', to: '' },
    ]);
  }, []); // Depend only on fetchData and editableFilters

  const columnsArticle = [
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
      label: 'Section',
      key: 'section',
      type: 'text',
    },
    {
      label: 'Channel',
      key: 'channel',
      type: 'text',
    },
    {
      label: 'Channel Date',
      key: 'channel_date',
      type: 'text',
    },

    {
      label: 'Page No.',
      key: 'page_no',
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
            <UiComponents.CustomIconButton
              color="secondary"
              component="p"
              variant="text"
            >
              <UiComponents.CustomTooltip title="Info">
                <Info size={14} />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>
          </Box>
        </>
      ),
    },
  ];

  const tableDataInitialArticle = [
    {
      id: 1,
      date: '2025-01-09',
      user: 'mohammad atwi',
      section: 'Culture',
      channel: 'Milliyet- ana gazete-tashra',
      channel_date: '2025-01-09',
      page_no: '-',
      time_spent: '-',
      action: 'Action',
    },
    {
      id: 2,
      date: '2025-01-09',
      user: 'mohammad atwi',
      section: 'Culture',
      channel: 'Milliyet- ana gazete-tashra',
      channel_date: '2025-01-09',
      page_no: '-',
      time_spent: '0 Hours 3 Minutes ',
      action: 'Action',
    },
    {
      id: 3,
      date: '2025-01-09',
      user: 'mohammad atwi',
      section: 'Culture',
      channel: 'Milliyet- ana gazete-tashra',
      channel_date: '2025-01-09',
      page_no: '-',
      time_spent: '-',
      action: 'Action',
    },
    {
      id: 4,
      date: '2025-01-09',
      user: 'mohammad atwi',
      section: 'Culture',
      channel: 'Milliyet- ana gazete-tashra',
      channel_date: '2025-01-09',
      page_no: '-',
      time_spent: '-',
      action: 'Action',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  return (
    <>
      <Header
        title="Page Production Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      ></Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <PageProductionReportFilters />

          <div className="">
            <TableComponent
              columns={columnsArticle}
              data={tableDataArticle}
              hasAction={false}
              hasCheckbox={false}
              hasPagination={true}
            />
          </div>
        </>
      </Container>
    </>
  );
};

export default PageProductionReport;
