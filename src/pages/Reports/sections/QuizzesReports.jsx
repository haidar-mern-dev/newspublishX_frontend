import { Box, Container, Typography, CircularProgress } from '@mui/material';
import { FileBarChart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

import Header from 'components/common/Header';
import { fetchQuizzesReports } from '../../../api/reports';
import NoDataFound from '../../../components/common/NoDataFound';
import TableComponent from '../../../components/common/TableComponent';
import GeneralSectionsEfficiencyFilters from '../../../components/reports/GeneralSectionsEfficiencyFilters';
import { PATHS } from '../../../routes/routePaths';

const QuizzesReports = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const breadcrumbs = [
    { label: 'Reports', to: PATHS.REPORTS },
    { label: 'Quizzes Reports', to: '' },
  ];

  // Load initial data with default filters
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      // Get current date
      const today = new Date();
      const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      
      // Format dates for API
      const fromDate = formatDate(firstDayOfMonth);
      const toDate = formatDate(today);
      
      if (!fromDate || !toDate) {
        toast.error('Error setting up initial date range');
        return;
      }
      
      const response = await fetchQuizzesReports({
        from_date: fromDate,
        to_date: toDate
      });
      
      if (response.success) {
        setData(response.data);
      } else {
        toast.error(response.message || 'Failed to fetch reports data');
      }
    } catch (error) {
      toast.error('An error occurred while fetching data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  // Safe date formatter
  const formatDate = (date) => {
    if (!date) return null;
    
    try {
      const dateObj = new Date(date);
      if (isNaN(dateObj.getTime())) {
        return null;
      }
      return dateObj.toISOString().split('T')[0]; // YYYY-MM-DD
    } catch (error) {
      console.error('Date formatting error:', error);
      return null;
    }
  };

  // Handle filter application
  const handleFilterApplied = (filteredData) => {
    setData(filteredData);
  };

  const columns = [
    {
      label: 'Section',
      key: 'section',
      type: 'text',
      render: (row) => row?.section || 'N/A',
    },
    {
      label: 'Cancelled',
      key: 'cancelled',
      type: 'text',
      render: (row) => row?.cancelled || 'N/A',
    },
    {
      label: 'For Desk Editing',
      key: 'for_desk_editing',
      type: 'text',
      render: (row) => row?.for_desk_editing || 'N/A',
    },
    {
      label: 'For Director Approval',
      key: 'for_director_approval',
      type: 'text',
      render: (row) => row?.for_director_approval || 'N/A',
    },
    {
      label: 'For Editors',
      key: 'for_editors',
      type: 'text',
      render: (row) => row?.for_editors || 'N/A',
    },
    {
      label: 'For Head of Section',
      key: 'for_head_of_section',
      type: 'text',
      render: (row) => row?.for_head_of_section || 'N/A',
    },
    {
      label: 'For Management Approval',
      key: 'for_management_approval',
      type: 'text',
      render: (row) => row?.for_management_approval || 'N/A',
    },
    {
      label: 'For Printing',
      key: 'for_printing',
      type: 'text',
      render: (row) => row?.for_printing || 'N/A',
    },
    {
      label: 'For Proofreading',
      key: 'for_proofreading',
      type: 'text',
      render: (row) => row?.for_proofreading || 'N/A',
    },
    {
      label: 'For Publishing',
      key: 'for_publishing',
      type: 'text',
      render: (row) => row?.for_publishing || 'N/A',
    },
    {
      label: 'For Reporter',
      key: 'for_reporter',
      type: 'text',
      render: (row) => row?.for_reporter || 'N/A',
    },
    {
      label: 'For Translation',
      key: 'for_translation',
      type: 'text',
      render: (row) => row?.for_translation || 'N/A',
    },
    {
      label: 'For Web',
      key: 'for_web',
      type: 'text',
      render: (row) => row?.for_web || 'N/A',
    },
    {
      label: 'For Web Final',
      key: 'for_web_final',
      type: 'text',
      render: (row) => row?.for_web_final || 'N/A',
    },
    {
      label: 'For Web Management',
      key: 'for_web_management',
      type: 'text',
      render: (row) => row?.for_web_management || 'N/A',
    },
    {
      label: 'For Web Proofreading',
      key: 'for_web_proofreading',
      type: 'text',
      render: (row) => row?.for_web_proofreading || 'N/A',
    },
    {
      label: 'PAGE MANAGEMENT,IMAGES',
      key: 'page_management_images',
      type: 'text',
      render: (row) => row?.page_management_images || 'N/A',
    },
    {
      label: 'Placed on Page',
      key: 'placed_on_page',
      type: 'text',
      render: (row) => row?.placed_on_page || 'N/A',
    },
    {
      label: 'Postponed',
      key: 'postponed',
      type: 'text',
      render: (row) => row?.postponed || 'N/A',
    },
    {
      label: 'Printed',
      key: 'printed',
      type: 'text',
      render: (row) => row?.printed || 'N/A',
    },
    {
      label: 'Published on Website',
      key: 'published_on_website',
      type: 'text',
      render: (row) => row?.published_on_website || 'N/A',
    },
    {
      label: 'Total',
      key: 'total',
      type: 'text',
      render: (row) => row?.total || 'N/A',
    },
  ];

  return (
    <>
      <Header
        title="Quizzes Reports"
        breadcrumbs={breadcrumbs}
        isBackButton={false}
      />

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <GeneralSectionsEfficiencyFilters onFilterApplied={handleFilterApplied} />
          
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
              <CircularProgress />
            </Box>
          ) : (
            data.length > 0 ? (
              data.map((departmentData, index) => (
                <Box key={index} sx={{ mb: 4 }}>
                  <Typography variant="h6">{departmentData?.heading}</Typography>
                  <TableComponent
                    key={index}
                    columns={columns}
                    data={departmentData.rows}
                    hasAction={false}
                    hasCheckbox={false}
                    hasPagination={false}
                  />
                </Box>
              ))
            ) : (
              <NoDataFound 
                title="No Reports Data Found"
                description="There are no reports data matching your current filters. Try changing your filter criteria or date range."
                icon={FileBarChart}
                buttonText="Reset Filters"
                onButtonClick={() => fetchInitialData()}
              />
            )
          )}
        </>
      </Container>
    </>
  );
};

export default QuizzesReports;