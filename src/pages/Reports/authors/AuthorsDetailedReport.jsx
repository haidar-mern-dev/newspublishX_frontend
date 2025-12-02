import { Box, CircularProgress, Container } from '@mui/material';
import { useEffect, useState } from 'react';

import { toast } from 'sonner';
import Header from 'components/common/Header';

import { endPoints } from '../../../api/endpoints';
import { postApiCallSafe } from '../../../api/methods';
import NoDataFound from '../../../components/common/NoDataFound';
import TableComponent from '../../../components/common/TableComponent';
import AuthorsDetailedReportFilters from '../../../components/reports/AuthorsDetailedReportFilters';
import { PATHS } from '../../../routes/routePaths';

const AuthorsDetailedReport = () => {
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [formattedFilters, setFormattedFilters] = useState([]);
  //  const []
  const breadcrumbs = ([
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Authors Detailed Report', to: '' },
  ]);

  const columnsArticle = [
    {
      label: 'Name',
      key: 'name',
      type: 'text',
      render: (row) => row?.name || 'N/A',
    },
    {
      label: 'Efficiency Rate',
      key: 'efficiency',
      type: 'text',
      render: (row) => row?.efficiency || 'N/A',
    },
  ];

  const fetchAllData = async () => {
    setLoading(true);
    const response = await postApiCallSafe(
      endPoints.reports.authorsDetails,
      {
        ...formattedFilters,
        channel_id: formattedFilters?.channel_id?.value,
        author_type_all: [formattedFilters?.author_type_all],
      }
    );

    if (response?.success) {
      setTableData(response?.data);
    } else {
      toast.error('Failed to fetch data');
    }
    setLoading(false);
  };

  useEffect(() => {
    if (formattedFilters?.channel_id)
      fetchAllData();
  }, [formattedFilters]);

  return (
    <>
      <Header
        title="Authors Detailed Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <AuthorsDetailedReportFilters setFormattedFilters={setFormattedFilters} />

          {loading ?
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(255, 255, 255, 0.7)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 10,
              }}
            >
              <CircularProgress />
            </Box> :
            <>
              {formattedFilters?.channel_id ?
                <TableComponent
                  columns={columnsArticle}
                  data={tableData}
                  hasAction={false}
                  hasCheckbox={false}
                  hasPagination={true}
                />
                :
                <NoDataFound
                  title="No Channel is Selected"
                  description="Select a channel from filters to view the report"
                  showButton={false}
                />
              }

            </>
          }
        </>
      </Container>
    </>
  );
};

export default AuthorsDetailedReport;
