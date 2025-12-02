import { Container } from '@mui/material';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import EventReportFilters from '../../../components/reports/EventReportFilters';
import { PATHS } from '../../../routes/routePaths';

const EventsReport = () => {

  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Event Report', to: '' },
  ];

  const columns = [
    {
      label: 'Start Date',
      key: 'start_date',
      type: 'text',
    },
    {
      label: 'End Date',
      key: 'end_date',
      type: 'text',
    },
    {
      label: 'Creator',
      key: 'creator',
      type: 'text',
    },

    {
      label: 'Name',
      key: 'name',
      type: 'text',
    },

    {
      label: 'Location',
      key: 'location',
      type: 'text',
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
    },

    {
      label: 'Group',
      key: 'group',
      type: 'text',
    },
    {
      label: 'Channel',
      key: 'channel',
      type: 'text',
    },
  ];

  const data = [
    {
      start_date: '2022-01-01',
      end_date: '2022-01-31',
      creator: 'John Doe',
      name: 'Event 1',
      location: 'New York',
      section: 'Section A',
      group: 'Group 1',
      channel: 'Channel 1',
    },
    {
      start_date: '2022-02-01',
      end_date: '2022-02-28',
      creator: 'Jane Smith',
      name: 'Event 2',
      location: 'Los Angeles',
      section: 'Section B',
      group: 'Group 2',
      channel: 'Channel 2',
    },
    {
      start_date: '2022-03-01',
      end_date: '2022-03-31',
      creator: 'Bob Johnson',
      name: 'Event 3',
      location: 'Chicago',
      section: 'Section C',
      group: 'Group 3',
      channel: 'Channel 3',
    },
    {
      start_date: '2022-04-01',
      end_date: '2022-04-30',
      creator: 'Alice Brown',
      name: 'Event 4',
      location: 'Houston',
      section: 'Section D',
      group: 'Group 4',
      channel: 'Channel 4',
    },
  ];

  return (
    <>
      <Header
        title="Articles Types Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      ></Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <EventReportFilters />
          <TableComponent
            columns={columns}
            data={data}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
          />
        </>
      </Container>
    </>
  );
};

export default EventsReport;
