import { Box, Container } from '@mui/material';
import 'assets/scss/PageTracker.scss';
import { useEffect } from 'react';
import Header from 'components/common/Header';
import TrackerItem from 'components/pageTracker/TrackerItem';
import NoDataFound from '../../components/common/NoDataFound';
import PageTrackerRightPanel from '../../components/pageTracker/PageTrackerRightPanel';
import TrackerFilter from '../../components/pageTracker/TrackerFilter';
import { useError } from '../../contexts/ErrorContext';
import { usePageTracker } from '../../hooks/usePageTracker';
import { PATHS } from '../../routes/routePaths';

const PageTracker = () => {
  const { handleApiError } = useError();
  
  const {
    data: trackerList,
    loading,
    error,
    filters: formData,
    aiToggle: AIToggle,
    expanded,
    selectedArticle,
    selectedPage,
    fetchData,
    updateFilters,
    resetFilters,
    setAIToggle,
    setExpanded,
    selectArticle,
    clearArticleSelection,
  } = usePageTracker();

  const breadcrumbs = [
    { label: 'Print', to: PATHS.PAGE_MANAGEMENT },
    { label: 'Page Tracker', to: '' },
  ];

  useEffect(() => {
    const params = {
      channel_id: formData.channel_id?.value,
      issue_date: formData.issue_date instanceof Date 
        ? formData.issue_date.toISOString().split('T')[0] 
        : formData.issue_date,
      page_number: formData.page_number?.value,
    };
    fetchData(params, handleApiError);
  }, [fetchData, formData, handleApiError]);

  const handleSetFormData = (newFilters) => {
    updateFilters(newFilters);
    console.log('New filters:', newFilters);
  };

  const handleResetFilters = () => {
    resetFilters();
  };

  const handleSetExpanded = (isExpanded) => {
    setExpanded(isExpanded);
  };

  const handleSetAIToggle = (isOpen) => {
    setAIToggle(isOpen);
    // Clear article selection when manually closing the panel
    if (!isOpen) {
      clearArticleSelection();
    }
  };

  const handleArticleClick = (articleData, pageData) => {
    selectArticle(articleData, pageData);
  };

  return (
    <>
      <Header title="Page Tracker" breadcrumbs={breadcrumbs} />

      <Box
        sx={{
          display: 'flex',
        }}
      >
        <Box
          sx={{
            width: '100%',
          }}
        >
          <TrackerFilter
            setExpanded={handleSetExpanded}
            formData={formData}
            setFormData={handleSetFormData}
          />
          <Container sx={{ padding: '0 !important' }} maxWidth="100%">
            {loading ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                Loading...
              </Box>
            ) : error ? (
              <Box sx={{ textAlign: 'center', py: 4, color: 'error.main' }}>
                Error: {error}
              </Box>
            ) : trackerList.length > 0 ? (
              trackerList.map((data, index) => (
                <Box key={`${data.printTitle}-${index}`} className="pageTrackerEntity">
                  <TrackerItem
                    data={data}
                    setAIToggle={handleSetAIToggle}
                    expandedAll={expanded}
                    onArticleClick={handleArticleClick}
                  />
                </Box>
              ))
            ) : (
              <NoDataFound onButtonClick={handleResetFilters} />
            )}
          </Container>
        </Box>

        {AIToggle && (
          <Box className="ai-right-box page-tracker-right">
            <PageTrackerRightPanel 
              setAIToggle={handleSetAIToggle}
              selectedArticle={selectedArticle}
              selectedPage={selectedPage}
            />
          </Box>
        )}
      </Box>
    </>
  );
};

export default PageTracker;
