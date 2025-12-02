import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { postApiCall, postApiCallSafe } from '../api/methods';
import {
  fetchDownloadMedia,
  getAuthToken,
  handleDownloadResponse,
} from '../utils/storiesMediaUtils/storiesUtils';
import { useError } from '../contexts/ErrorContext';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../routes/routePaths';

const useStoryOperations = (storyId) => {
  const navigate = useNavigate();
  const { handleApiError } = useError();
  const handleCheckinNoSave = async () => {
    try {
      const response = await postApiCallSafe(endPoints.stories.checkinNoSave, {
        story_id: storyId,
      }, {}, handleApiError);
      if (response?.success) {
        toast.success('Story checked in successfully');
        navigate(PATHS.STORIES_LIST);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to check in story');
    }
  };

  const handleDownloadMedia = async () => {
    try {
      const authToken = getAuthToken();
      if (!authToken) return;

      toast.loading('Preparing download...');
      const response = await fetchDownloadMedia(authToken, storyId);
      await handleDownloadResponse(response);

      toast.dismiss();
      toast.success('Download started successfully');
    } catch (error) {
      console.error('Error initiating download:', error);
      toast.dismiss();
      toast.error('Failed to initiate download');
    }
  };

  return { handleCheckinNoSave, handleDownloadMedia };
};

export default useStoryOperations; 