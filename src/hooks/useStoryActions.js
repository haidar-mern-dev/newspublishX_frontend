import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { getApiCall } from '../api/methods';
import { STORIES_ACTION } from '../utils/constants';

const useStoryActions = (storyId) => {
  const [storyActions, setStoryActions] = useState([]);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchStoriesActions = async (id) => {
    setActionLoading(true);
    try {
      const response = await getApiCall(endPoints.stories.storiesAction, {
        context: STORIES_ACTION.EDIT,
        story_id: id,
      });
      setStoryActions(response?.data);
    } catch (error) {
      console.error('Error fetching stories actions:', error);
      toast.error('Error fetching stories actions');
    } finally {
      setActionLoading(false);
    }
  };

  useEffect(() => {
    if (storyId) {
      fetchStoriesActions(storyId);
    }
  }, [storyId]);

  return { storyActions, actionLoading };
};

export default useStoryActions; 