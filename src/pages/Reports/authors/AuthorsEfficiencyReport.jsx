import { Box, CircularProgress, Container } from '@mui/material';
import { useEffect, useState } from 'react';

import { toast } from 'sonner';
import Header from 'components/common/Header';

import { endPoints } from '../../../api/endpoints';
import { postApiCallSafe } from '../../../api/methods';
import NoDataFound from '../../../components/common/NoDataFound';
import TableComponent from '../../../components/common/TableComponent';
import AuthorsEfficiencyReportFilters from '../../../components/reports/AuthorsEfficiencyReportFilters';
import { PATHS } from '../../../routes/routePaths';

const AuthorsEfficiencyReport = () => {
  const breadcrumbs = ([
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Authors Efficiency Report', to: '' },
  ]);

  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [formattedFilters, setFormattedFilters] = useState([]);

  useEffect(() => {

  }, []); // Depend only on fetchData and editableFilters

  const columnsArticle = [
    {
      label: 'Channel Name',
      key: 'publication',
      type: 'text',
      render: (row) => row?.publication?.PUB_NAME || 'N/A',
    },
    {
      label: 'Status Name',
      key: 'status',
      type: 'text',
      render: (row) => row?.status?.STA_NAME || 'N/A',
    },
    {
      label: 'Page Number',
      key: 'A_TARGETPAGE',
      type: 'number',
      render: (row) => row?.A_TARGETPAGE,
    },
    {
      label: 'Title',
      key: 'A_TITLE',
      type: 'text',
      render: (row) => row?.A_TITLE || 'N/A',
    },
    {
      label: 'Author',
      key: 'author',
      type: 'text',
      render: (row) => row?.author || 'N/A',
    },
    {
      label: 'Story Types',
      key: 'story_types',
      type: 'text',
      render: (row) => row?.story_types || 'N/A',
    },
    {
      label: 'Story Value',
      key: 'story_value',
      type: 'text',
      render: (row) => row?.story_value || 'N/A',
    },
    {
      label: 'Issue Date',
      key: 'A_ISSUEDATE',
      type: 'text',
      render: (row) => row?.A_ISSUEDATE || 'N/A',
    },
    {
      label: 'Description',
      key: 'description',
      type: 'text',
      render: (row) => row?.description || 'N/A',
    },
  ];

  const fetchAllData = async () => {
     setLoading(true);
     const response = await postApiCallSafe(
       endPoints.reports.authorsEfficiency,
       {
         ...formattedFilters,
         channel_id: formattedFilters?.channel_id?.value,
         section_id: formattedFilters?.section_id?.value,
        //  author_ids: [formattedFilters?.author_type_all],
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
        title="Authors Efficiency Report"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <AuthorsEfficiencyReportFilters setFormattedFilters={setFormattedFilters} />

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

export default AuthorsEfficiencyReport;
