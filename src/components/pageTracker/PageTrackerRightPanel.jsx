import { Avatar, Box, Grid, Typography } from '@mui/material';
import { PenLine, X } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../theme/palette';
import { formatDate } from '../../utils';
import * as UiComponents from '../ui';

const PageTrackerRightPanel = ({
  setAIToggle,
  selectedArticle,
  selectedPage
}) => {
  // Extract article images
  const getArticleImages = () => {
    if (!selectedArticle?.IMAGES) return [];
    return selectedArticle.IMAGES.map(img => img.main_image_url).filter(Boolean);
  };

  // Generate article content preview
  const getArticleContent = () => {
    if (selectedArticle?.A_SUBTITLE) {
      return selectedArticle.A_SUBTITLE;
    }
    return "Article content will be displayed here when available from the API.";
  };

  const articleImages = getArticleImages();
  
  return (
    <>
      <Box
        className="ai-recommedation-pannel side-panel-right open"       
      >
       <Box
            className="filter-top-event"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography
              className="formSectionTitle"
              variant="h5"
              fontWeight={700}
              letterSpacing="-0.5px"
            >
              {selectedArticle?.A_ID || selectedPage?.pageID || 'Article Details'}
            </Typography>

            <UiComponents.CustomIconButton
              size="large"
              color='secondary'
              onClick={() => setAIToggle(false)}
            >
              <X />
            </UiComponents.CustomIconButton>
          </Box>

          <Box
            className="filter-scroll"
            display="flex"
            flexDirection="column"
            gap={5}
            sx={{
              height: 'calc(100vh - 162px)',
            }}
          >
            <Box mb={5}
              sx={{
                position: 'relative'
              }}
            >
              <UiComponents.CustomIconButton
              size="large"
              color="primary"
              className="edit-tracks"
            >
              <PenLine />
              </UiComponents.CustomIconButton>
              
              <Grid className='track-table-row' gap={4}>
                <Box className="track-table-col">
                  <Typography variant="body2" fontWeight={700}>
                  ID:
                  </Typography>
                </Box>
                <Box className="track-table-col">
                  <Typography variant="body2">
                  {selectedArticle?.A_ID || selectedPage?.pageID || 'N/A'}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid className='track-table-row' gap={4}>
                <Box className="track-table-col">
                  <Typography variant="body2" fontWeight={700}>
                  Publication: 
                  </Typography>
                </Box>
                <Box className="track-table-col">
                  <Typography variant="body2">
                  {selectedPage?.publicationName || 'N/A'}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid className='track-table-row' gap={4}>
                <Box className="track-table-col">
                  <Typography variant="body2" fontWeight={700}>
                  Canvas Section:
                  </Typography>
                </Box>
                <Box className="track-table-col">
                  <Typography variant="body2">
                  {selectedPage?.sectionName || 'N/A'}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid className='track-table-row' gap={4}>
                <Box className="track-table-col">
                  <Typography variant="body2" fontWeight={700}>
                  Author:
                  </Typography>
                </Box>
                <Box className="track-table-col">
                  <Typography variant="body2">
                  {selectedArticle?.A_BYLINE || 'N/A'}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid className='track-table-row' gap={4}>
                <Box className="track-table-col">
                  <Typography variant="body2" fontWeight={700}>
                  Issue Date:
                  </Typography>
                </Box>
                <Box className="track-table-col">
                  <Typography variant="body2">
                  {formatDate(selectedArticle?.A_ISSUEDATE || selectedPage?.issueDate)}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid className='track-table-row' gap={4}>
                <Box className="track-table-col">
                  <Typography variant="body2" fontWeight={700}>
                  Page Number:
                  </Typography>
                </Box>
                <Box className="track-table-col">
                  <Typography variant="body2">
                  {selectedPage?.pageNumber || 'N/A'}
                  </Typography>
                </Box>
              </Grid>

              <Grid className='track-table-row' gap={4}>
                <Box className="track-table-col">
                  <Typography variant="body2" fontWeight={700}>
                  Last Edited:
                  </Typography>
                </Box>
                <Box className="track-table-col">
                  <Typography variant="body2">
                  {formatDate(selectedArticle?.A_LASTEDITED)}
                  </Typography>
                </Box>
              </Grid>
              
            </Box>

            {/* Article Images */}
            {articleImages.length > 0 && (
              <Box className="pageImagesList" mb={4}>
                {articleImages.slice(0, 4).map((imageUrl, index) => (
                  <Avatar 
                    key={index}
                    variant="square" 
                    src={imageUrl} 
                    className="pageImage"
                    sx={{
                      width: 60,
                      height: 60,
                      mr: 1,
                    }}
                  />
                ))}
              </Box>
            )}

            {/* Article Title and Content */}
            <Box className="track-list">
              <Typography
                variant="body1"
                fontWeight={700}
                pb={4}
                mb={4}
                sx={{
                  borderBottom: `1px solid ${palette.neutral[200]}`
                }}
              >
                {selectedArticle?.A_TITLE || selectedPage?.title || 'Article Title'}
              </Typography>

              <Box className="tracker-list-content">
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {getArticleContent()}
                </Typography>
                
                {selectedArticle?.A_SUBTITLE && (
                  <Typography variant="body2">
                    {selectedArticle.A_SUBTITLE}
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Summary Section */}
            <Box className="track-list">
              <Typography
                variant="body1"
                fontWeight={700}
                pb={4}
                mb={4}
                sx={{
                  borderBottom: `1px solid ${palette.neutral[200]}`
                }}
              >
                Summary
              </Typography>

              <Box className="tracker-list-content">
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Article ID:</strong> {selectedArticle?.A_ID || 'N/A'}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Status ID:</strong> {selectedArticle?.STA_ID || 'N/A'}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Images:</strong> {articleImages.length} attached
                </Typography>
                <Typography variant="body2">
                  <strong>Page Details:</strong> {selectedPage?.publicationName} - {selectedPage?.sectionName} - {selectedPage?.pageNumber}
                </Typography>
              </Box>
            </Box>
          </Box>
      </Box>
    </>
  );
};

PageTrackerRightPanel.propTypes = {
  setAIToggle: PropTypes.func.isRequired,
  selectedArticle: PropTypes.object,
  selectedPage: PropTypes.object,
};

export default PageTrackerRightPanel;
