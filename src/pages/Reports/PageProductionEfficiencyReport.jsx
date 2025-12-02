import { Box, Container } from '@mui/material';
import { Info } from 'lucide-react';
import { useEffect, useState } from 'react';

import Header from 'components/common/Header';

import TableComponent from '../../components/common/TableComponent';
import PageProductionEfficiencyReportFilter from '../../components/reports/PageProductionEfficiencyReportFilter';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const PageProductionEfficiencyReport = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Reports', to: PATHS.REPORTS },
      { label: 'Page Production Efficiency Report', to: '' },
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
      label: 'Channel',
      key: 'channel',
      type: 'text',
    },
    {
      label: 'Time of Approval',
      key: 'time_approval',
      type: 'text',
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
    },
    {
      label: 'Page No.',
      key: 'page_no',
      type: 'text',
    },
    {
      label: 'For Final Desk Editing',
      key: 'final_desk_editing',
      type: 'text',
    },
    {
      label: 'Total Time',
      key: 'total_time',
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
      channel: 'Milliyet- ana gazete-tashra',
      time_approval: '2024-06-07 17:45:59',
      section: 'Culture',
      page_no: '-',
      channel_date: '2025-01-09',
      final_desk_editing: '-',
      total_time: '-',
      action: 'Action',
    },
    {
      id: 2,
      date: '2025-01-09',
      user: 'mohammad atwi',
      channel: 'Milliyet- ana gazete-tashra',
      time_approval: '2024-06-07 17:45:59',
      section: 'Culture',
      page_no: '-',
      channel_date: '2025-01-09',
      final_desk_editing: '0 Hours 3 Minutes ',
      total_time: '0 Hours 3 Minutes ',
      action: 'Action',
    },
    {
      id: 3,
      date: '2025-01-09',
      user: 'mohammad atwi',
      channel: 'Milliyet- ana gazete-tashra',
      time_approval: '2024-06-07 17:45:59',
      section: 'Culture',
      page_no: '-',
      channel_date: '2025-01-09',
      final_desk_editing: '-',
      total_time: '-',
      action: 'Action',
    },
    {
      id: 4,
      date: '2025-01-09',
      user: 'mohammad atwi',
      channel: 'Milliyet- ana gazete-tashra',
      time_approval: '2024-06-07 17:45:59',
      section: 'Culture',
      page_no: '-',
      channel_date: '2025-01-09',
      final_desk_editing: '-',
      total_time: '-',
      action: 'Action',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  return (
    <>
      <Header
        title="Page Production Efficiency Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      ></Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <PageProductionEfficiencyReportFilter />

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

export default PageProductionEfficiencyReport;
