import { Container } from '@mui/material';

import Header from 'components/common/Header';

import TableComponent from '../../../components/common/TableComponent';
import ViewCountReportFilters from '../../../components/reports/ViewCountReportFilters';
import { PATHS } from '../../../routes/routePaths';

const ViewCountReport = () => {

  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'View Count Report', to: '' },
  ];

  const columnsArticle = [
    {
      label: 'Story ID',
      key: 'story_id',
      type: 'text',
    },
    {
      label: 'Author Name',
      key: 'author_name',
      type: 'text',
    },
    {
      label: 'Visit_Count',
      key: 'visit_count',
      type: 'text',
    },
  ];

  const data = [
    {
      story_id: 'ART-001',
      author_name: 'John Doe',
      visit_count: '100',
    },
    {
      story_id: 'ART-002',
      author_name: 'Jane Smith',
      visit_count: '50',
    },
    {
      story_id: 'ART-003',
      author_name: 'Bob Johnson',
      visit_count: '200',
    },
    {
      story_id: 'ART-004',
      author_name: 'Alice Brown',
      visit_count: '75',
    },
  ];

  return (
    <>
      <Header
        title="View Count Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <ViewCountReportFilters />
          <TableComponent
            columns={columnsArticle}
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

export default ViewCountReport;
