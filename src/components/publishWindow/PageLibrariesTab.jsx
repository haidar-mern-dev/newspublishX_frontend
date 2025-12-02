import { Box, LinearProgress, Typography } from '@mui/material';
import { Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import { postApiCallSafe, deleteApiCallSafe } from '../../api/methods';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import * as UiComponents from '../ui';

const PageLibrariesTab = () => {
  const [searchParams] = useSearchParams();
  const [pageLibrariesData, setPageLibrariesData] = useState([]);
  const [loading, setLoading] = useState(false);
 
  const fetchPageLibrariesData = async () => {
    setLoading(true);
    
    const payload = {};
    const channel_id = searchParams.get('channel_id') || null;
    const section_id = searchParams.get('section_id') || null;
    const page = searchParams.get('page') || null;
    const status = searchParams.get('status') || null;
    const users = searchParams.get('users') || null;
    const authors = searchParams.get('authors') || null;
    const storyflag = searchParams.get('storyflag') || null;
    const date = searchParams.get('date') || null;
    
    if (channel_id) payload.channel_id = parseInt(channel_id);
    if (section_id) payload.sections_id = parseInt(section_id);
    if (page) {
      payload.pages = Array.isArray(page) ? page.map(p => parseInt(p)) : [parseInt(page)];
    }
    if (date) payload.date = date;
    
    if (status) payload.status = status;
    if (users) payload.users = users;
    if (authors) payload.authors = authors;
    if (storyflag) payload.storyflag = storyflag;
    
    payload.per_page = 15;
    payload.order_by = 'plb_id';
    payload.order_direction = 'asc';
    
    const response = await postApiCallSafe(
      endPoints.PublishWindow.getPageLibraries,
      payload
    );
    
    if (response.success) {
      setPageLibrariesData(response.data);
    } else {
      setPageLibrariesData([]);
    }
    
    setLoading(false);
  };

  useEffect(() => {
    fetchPageLibrariesData();
  }, [searchParams]);

  const handleImageError = (e) => {
    e.target.src = Images.defaultImage;
  };

  const handleDeletePageLibrary = async (libraryId) => {
    const response = await deleteApiCallSafe(
      endPoints.PublishWindow.deletePageLibrary,
      {
        id: libraryId,
      }
    );

    if (response.success) {
      toast.success('Page library deleted successfully');
      // Refresh the page libraries data
      fetchPageLibrariesData();
    } else {
      toast.error('Failed to delete page library');
    }
  };

  return (
    <>
      {loading ? (
        <Box sx={{ textAlign: 'center', py: 3 }}>
          <LinearProgress />
        </Box>
      ) : (
        <Box className="page-libraries-row">
          {pageLibrariesData.length > 0 ? (
            pageLibrariesData.map((item) => (
              <Box
                key={item.plb_id}
                className="page-libraries-col"
                sx={{
                  cursor: 'pointer',
                  alignItems: 'center',
                  position: 'relative',
                }}
              >
                <Box
                  className="page-image"
                  sx={{
                    minWidth: '48px',
                    maxWidth: '48px',
                    height: '48px',
                  }}
                >
                  <UiComponents.CustomImage
                    src={item.plb_snippet}
                    onError={handleImageError}
                  />
                </Box>
                <Box className="page-list-content">
                  <Typography
                    variant="body2"
                    sx={{
                      color: palette.neutral[600],
                      letterSpacing: '-0.25px',
                    }}
                  >
                    {item.plb_name}
                  </Typography>
                  {item.sections && item.sections.length > 0 && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: palette.neutral[400],
                        fontStyle: 'italic',
                      }}
                    >
                      Sections:{' '}
                      {item.sections.map((sec) => sec.SEC_NAME).join(', ')}
                    </Typography>
                  )}
                </Box>
                <Box
                  sx={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                  }}
                >
                  <UiComponents.CustomIconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePageLibrary(item.plb_id);
                    }}
                    sx={{
                      color: palette.error.main,
                      '&:hover': {
                        backgroundColor: palette.error[50],
                      },
                    }}
                  >
                    <Trash2 color='red' size={16} />
                  </UiComponents.CustomIconButton>
                </Box>
              </Box>
            ))
          ) : (
            <Box sx={{ p: 3, width: '100%', textAlign: 'center' }}>
              <Typography variant="body1">No page libraries found</Typography>
            </Box>
          )}
        </Box>
      )}
    </>
  );
};

export default PageLibrariesTab;
