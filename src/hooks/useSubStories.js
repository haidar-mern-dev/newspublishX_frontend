import { useState, useEffect } from 'react';
import { endPoints } from '../api/endpoints';
import { getApiCall } from '../api/methods';

const useSubStories = (storyId) => {
  const [subStories, setSubStories] = useState([]);

  const fetchSubStories = async () => {
    try {
      const response = await getApiCall(endPoints.stories.subStories, {
        story_id: storyId,
      });
      setSubStories(response.data);
    } catch (error) {
      console.error('Error fetching sub stories:', error);
    }
  };

  useEffect(() => {
    if (storyId) {
      fetchSubStories();
    }
  }, [storyId]);

  return { subStories, fetchSubStories };
};

export default useSubStories; 