import { Box, CircularProgress, Container } from '@mui/material';
import { useEffect, useState } from 'react';
import Header from 'components/common/Header';
import { fetchAuthorsProductivity } from '../../../api/reports';
import NoDataFound from '../../../components/common/NoDataFound';
import TableComponent from '../../../components/common/TableComponent';
import AuthorsProductivityReportFilters from '../../../components/reports/AuthorsProductivityReportFilters';
import { useError } from '../../../contexts/ErrorContext';
import { PATHS } from '../../../routes/routePaths';

const AuthorsProductivityReport = () => {
  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Authors Productivity Report', to: '' },
  ];

  const { showError, handleApiError } = useError();
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [formattedFilters, setFormattedFilters] = useState([]);

  const columns = [
    { label: 'Author ID', key: 'a_id', type: 'text', render: (row) => row?.a_id || 'N/A' },
    { label: 'Author Name', key: 'name', type: 'text', render: (row) => row?.name || 'N/A' },
    { label: 'Organizational Unit', key: 'a_type', type: 'text', render: (row) => row?.a_type || 'N/A' },
    { label: 'Word Count', key: 'word_count', type: 'number', render: (row) => row?.word_count },
    { label: 'Stories Count', key: 'articles_count', type: 'number', render: (row) => row?.articles_count },
    { label: 'Shared Stories Count', key: 'shared_articles_count', type: 'number', render: (row) => row?.shared_articles_count },
    { label: 'Report Author Visit Count', key: 'visit_count', type: 'number', render: (row) => row?.visit_count },
  ];

  const fetchAllData = async () => {
    setLoading(true);
    const response = await fetchAuthorsProductivity({
      ...formattedFilters,
      channel_id: formattedFilters?.channel_id?.value,
    }, handleApiError);
    if (response?.success) {
      setTableData(response?.data);
    } else {
      showError('Failed to fetch data');
    }
    setLoading(false);
  };

  useEffect(() => {
    if (formattedFilters?.channel_id) fetchAllData();
  }, [formattedFilters]);

  return (
    <>
      <Header title="Authors Productivity Report" breadcrumbs={breadcrumbs} isBackButton={false} />
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <AuthorsProductivityReportFilters setFormattedFilters={setFormattedFilters} />
          {loading ? (
            <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(255, 255, 255, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              {formattedFilters?.channel_id ? (
                <TableComponent columns={columns} data={tableData} hasAction={false} hasCheckbox={false} hasPagination={false} />
              ) : (
                <NoDataFound title="No Channel is Selected" description="Select a channel from filters to view the report" showButton={false} />
              )}
            </>
          )}
        </>
      </Container>
    </>
  );
};

export default AuthorsProductivityReport;
