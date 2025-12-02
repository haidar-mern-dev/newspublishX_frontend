import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchPageTrackerData,
  setPageTrackerFilters,
  resetPageTrackerFilters,
  setPageTrackerAIToggle,
  setPageTrackerExpanded,
  setSelectedArticle,
  clearSelectedArticle,
} from '../store/actions/pageTrackerActions';

/**
 * Custom hook for managing PageTracker state and actions
 * @returns {Object} PageTracker state and action handlers
 */

export const usePageTracker = () => {
  const dispatch = useDispatch();
  
  // Get state from Redux
  const pageTrackerState = useSelector((state) => state.pageTracker);
  
  const fetchData = useCallback(
    (params, handleApiError) => {
      dispatch(fetchPageTrackerData(params, handleApiError));
    },
    [dispatch]
  );
  
  const updateFilters = useCallback(
    (newFilters) => {
      dispatch(setPageTrackerFilters(newFilters));
    },
    [dispatch]
  );
  
  const resetFilters = useCallback(() => {
    dispatch(resetPageTrackerFilters());
  }, [dispatch]);
  
  const setAIToggle = useCallback(
    (isOpen) => {
      dispatch(setPageTrackerAIToggle(isOpen));
    },
    [dispatch]
  );
  
  const setExpanded = useCallback(
    (isExpanded) => {
      dispatch(setPageTrackerExpanded(isExpanded));
    },
    [dispatch]
  );
  
  const selectArticle = useCallback(
    (articleData, pageData) => {
      dispatch(setSelectedArticle(articleData, pageData));
    },
    [dispatch]
  );
  
  const clearArticleSelection = useCallback(() => {
    dispatch(clearSelectedArticle());
  }, [dispatch]);
  
  return {
    // State
    ...pageTrackerState,
    
    // Actions
    fetchData,
    updateFilters,
    resetFilters,
    setAIToggle,
    setExpanded,
    selectArticle,
    clearArticleSelection,
  };
}; 