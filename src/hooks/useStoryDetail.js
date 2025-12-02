import { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { getStoryInfo, getStoryNavigation, getStoryData } from '../api/stories';
import { saveNavigationStory } from '../store/actions/commonActions';
import { setInternalStoryLink } from '../store/actions/storiesActions';

/**
 * Custom hook for managing story detail data
 * @param {string} storyId - The story ID
 * @param {Function} errorHandler - Optional error handler function
 * @returns {Object} Object containing story detail state and operations
 */
export const useStoryDetail = (storyId, errorHandler = null) => {
  const dispatch = useDispatch();
  const [story, setStory] = useState(null);
  const [storyData, setStoryData] = useState(null);
  const [editorData, setEditorData] = useState({ blocks: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStory = useCallback(async () => {
    if (!storyId) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await getStoryInfo(storyId, errorHandler);
      setStory(response.data);
      // Ensure editorData has at least an empty blocks array
      const editorContent = response.data.editorData || { blocks: [] };
      setEditorData(editorContent);
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [storyId, errorHandler]);

  const fetchStoryNavigation = useCallback(async () => {
    if (!storyId) return;
    
    try {
      const response = await getStoryNavigation(storyId, errorHandler);
      dispatch(saveNavigationStory({ items: response.data, key: 'story' }));
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    }
  }, [storyId, dispatch, errorHandler]);

  const fetchStoryData = useCallback(async () => {
    if (!storyId) return;
    
    try {
      const response = await getStoryData({ story_id: storyId }, errorHandler);
      setStoryData(response.data);
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    }
  }, [storyId, errorHandler]);

  const fetchAllStoryData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      await Promise.all([
        fetchStory(),
        fetchStoryNavigation(),
        fetchStoryData()
      ]);
      dispatch(setInternalStoryLink(true));
    } catch (err) {
      setError(err);
      if (errorHandler) {
        errorHandler(err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [fetchStory, fetchStoryNavigation, fetchStoryData, dispatch, errorHandler]);

  const updateStory = useCallback((updatedStory) => {
    setStory(updatedStory);
  }, []);

  const updateEditorData = useCallback((updatedEditorData) => {
    setEditorData(updatedEditorData);
  }, []);

  const updateStoryData = useCallback((updatedStoryData) => {
    setStoryData(updatedStoryData);
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    if (storyId) {
      fetchAllStoryData();
    }
  }, [storyId, fetchAllStoryData]);

  return {
    story,
    storyData,
    editorData,
    isLoading,
    error,
    fetchStory,
    fetchStoryNavigation,
    fetchStoryData,
    fetchAllStoryData,
    updateStory,
    updateEditorData,
    updateStoryData,
  };
}; 