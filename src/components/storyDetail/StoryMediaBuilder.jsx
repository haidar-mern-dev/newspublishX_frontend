import { Box, Button, Grid } from '@mui/material';
import 'assets/scss/StoryMediaBuilder.scss';
import { Download } from 'lucide-react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import {
  setMediaBuilder,
  setMediaStatusOptions,
} from '../../store/actions/storiesMediaActions';
import { fetchDownloadMedia, formatMediaData, getAuthToken, handleDownloadResponse } from '../../utils/storiesMediaUtils/storiesUtils';
import MainSideDrawer from "../common/MainSideDrawer";
import NoDataFound from '../common/NoDataFound';
import MediaItem from '../mediaList/MediaItem';

const StoryMediaBuilder = () => {
  const mediaData = useSelector((state) => state.storiesMedia.mediaBuilder);

  const { story_id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    fetchStoryRelatedMedia();
  }, []);

  const statusOptions = useSelector(
    (state) => state.storiesMedia.mediaStatusOptions
  );

  const fetchStatusOptions = async () => {
    try {
      const response = await getApiCall(endPoints.media.allowedStatuses);
      dispatch(setMediaStatusOptions(response.data));
    } catch (error) {
      console.error('Error fetching status options:', error);
    }
  };

  useEffect(() => {
    if (statusOptions.length === 0) {
      fetchStatusOptions();
    }
  }, [statusOptions]);

  const fetchStoryRelatedMedia = async () => {
    try {
      const response = await getApiCall(endPoints.stories.storyRelatedMedia, {
        story_id: story_id,
      });
      const formattedData = formatMediaData(response.data);
      dispatch(setMediaBuilder(formattedData));
    } catch (error) {
      console.log(error, 'error');
    }
  };

  const handleClose = () => {
    dispatch({ type: 'CLOSE_ALL_DRAWERS' });
  };

  const handleDownloadMedia = async () => {
    try {
      const authToken = getAuthToken();
      if (!authToken) return;

      toast.loading('Preparing download...');
      const response = await fetchDownloadMedia(authToken, story_id);
      await handleDownloadResponse(response);

      toast.dismiss();
      toast.success('Download started successfully');
    } catch (error) {
      console.error('Error initiating download:', error);
      toast.dismiss();
      toast.error('Failed to initiate download');
    }
  };

  return (
    <MainSideDrawer
      title="Media Builder"
      closeClick={handleClose}
      additionalParentClass="fullOnMobile"
      maxWidth="1440px"
    >
      <Box className="storyMediaBuilder">
        <Grid mb={6} container spacing={0} className="blockHeader">
          <Grid item flexGrow={1}>
            {mediaData?.length > 0 && (
              <Box
                display="flex"
                justifyContent="flex-end"
                className="blockHeaderButtons"
              >
                <Button
                  variant="text"
                  color="primary"
                  startIcon={<Download size={16} />}
                  onClick={handleDownloadMedia}
                >
                  Download All
                </Button>
              </Box>
            )}
          </Grid>
        </Grid>
        {mediaData?.length === 0 && (
          <Box sx={{ mt: 10 }}>
            <NoDataFound
              title="No Media found"
              description="There are no media. Upload media first." 
              showButton={false}
            />
          </Box>
        )}
        {mediaData?.length > 0 && (
          <Grid container spacing={0}>
            {mediaData?.map((media) => (
              <MediaItem
                media={media}
                withForm={true}
                mediaData={mediaData}
                key={media.id}
                statusOptions={statusOptions}
              />
            ))}
          </Grid>
        )}
      </Box>
    </MainSideDrawer>
  );
};

export default StoryMediaBuilder;
