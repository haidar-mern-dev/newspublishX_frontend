import { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { getApiCall, postApiCall, postApiCallSafe } from '../api/methods';
import { fetchRelatedStories } from '../store/actions/dropdownActions';
import { closeInfoModal } from '../store/actions/listActions';
import { setPagination } from '../store/actions/storiesMediaActions';
import { SILENT_REFRESH_INTERVAL } from '../utils/constants';
import { transformedCreateStoryData } from '../utils/storiesMediaUtils/storiesUtils';
import useSilentRefresh from './useSilentRefresh';

export const useStoriesData = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filters = useSelector((state) => state?.storiesMedia?.filters);
  const currentPage = useSelector((state) => state.storiesMedia.currentPage);
  const itemsPerPage = useSelector((state) => state.storiesMedia.itemsPerPage);
  const activeAddInternalLinksButton = useSelector(
    (state) => state.storiesState.setInternalStoryLinks
  );
  const { activeFilterId, listType } = useSelector((state) => state.list);
  const { story_id } = useSelector((state) => state.common.activeIds);
  const refreshFilters = useSelector((state) => state.list.refreshFilters);

  // Create a stable reference to filters
  const filtersString = JSON.stringify(filters);
  const memoizedFilters = useMemo(() => filters, [filtersString, filters]);

  // Prevent infinite loops by tracking if API call is in progress
  const apiCallInProgressRef = useRef(false);
  const abortControllerRef = useRef(null);

  const [totalPages, setTotalPages] = useState(1);
  const [storiesData, setStoriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalLoading, setGlobalLoading] = useState(false);
  const [createStoryLoading, setCreateStoryLoading] = useState(false);
  const [tableData, setTableData] = useState([]);

  // console.log(activeFilterId, 'activeFilterId');
  

  const fetchStories = useCallback(async (options = {}) => {
    
    
    // Basic validation checks
    if (!activeFilterId || listType !== 'stories') {
      return;
    }
    
    // Set loading state first (skip for silent refresh)
    const showLoading = !options.silentRefresh;
    if (showLoading) {
      setLoading(true);
      setStoriesData([]);
    }
    
    if (apiCallInProgressRef.current && options.silentRefresh) return;

    // Cancel previous request if it exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new AbortController for this request
    abortControllerRef.current = new AbortController();
    apiCallInProgressRef.current = true;
    try {
      const formattedDate = memoizedFilters.date
        ? new Date(memoizedFilters.date).toISOString().split('T')[0]
        : '';

      let params = {
        filter_id: Number(activeFilterId) || '',
        channel_ids: memoizedFilters.channel_ids?.map((item) => item.value)?.map(Number),
        section_ids: memoizedFilters.section_ids?.map((item) => item.value)?.map(Number),
        date: formattedDate,
        status_id: Array.isArray(memoizedFilters?.status_id) ? memoizedFilters?.status_id?.[0]?.value : null,
        author_ids: memoizedFilters.author?.map((item) => item.value)?.map(Number),
        sort: memoizedFilters.sort?.value || 'A_LASTEDITED',
        search_criteria: memoizedFilters?.search_criteria || '',
        ...(memoizedFilters?.page_numbers && memoizedFilters?.page_numbers?.value !== '' ? { page_numbers: [memoizedFilters?.page_numbers?.value] } : []),
        page: currentPage,
        per_page: itemsPerPage,
        // Advanced filters
        ...(memoizedFilters.algorithm && { algorithm: memoizedFilters.algorithm.value }),
        ...(memoizedFilters.searchInsideFilters !== undefined && { 
          search_inside_filters: memoizedFilters.searchInsideFilters 
        }),
        ...(memoizedFilters.search_in && { search_in: memoizedFilters.search_in }),
      };
      const apiOptions = { signal: abortControllerRef.current.signal };
      let response = [];

      if (activeAddInternalLinksButton) {
        params.story_id = story_id;
        response = await postApiCall(
          endPoints.stories.listPrepareStory,
          params,
          {},
          null,
          apiOptions
        );
      } else {
        response = await postApiCallSafe(endPoints.stories.list, params);
      }

      // Only update state if the request wasn't aborted
      if (!abortControllerRef.current?.signal.aborted) {
        setStoriesData(response?.data);
        setTotalPages(response?.pagination?.total_pages || 1);
      }
    } catch (error) {
      // Don't log error if request was aborted
      if (error.name !== 'AbortError') {
        console.error('Error fetching stories:', error);
      }
    } finally {
      apiCallInProgressRef.current = false;
      if (showLoading) 
        setLoading(false);
    }
  }, [listType, memoizedFilters, activeFilterId, currentPage, itemsPerPage, activeAddInternalLinksButton, story_id]);

  const handlePageChange = (page, clearInfoModalData = null) => {
    dispatch(setPagination(page, itemsPerPage));
    // Close info modal when pagination changes
    dispatch(closeInfoModal());
    // Clear info modal data if callback is provided
    if (clearInfoModalData) {
      clearInfoModalData(null);
    }
  };

  const handleCheckout = async (data) => {
    try {
      const response = await postApiCall(endPoints.stories.storyCheckout, {
        story_id: data.A_ID,
      });
      if (response) {
        toast.success('Story checked out successfully.');
      }
    } catch (error) {
      console.error('Error checking out story:', error);
      toast.error('Failed to checkout story.');
    }
  };

  const createStory = async (formValues, initialFormValues, setFormValues, setCreateStoryModalOpen) => {
    setCreateStoryLoading(true);
    const transformedData = transformedCreateStoryData(formValues);

    try {
      const response = await postApiCall(
        endPoints.stories.createNewStory,
        transformedData
      );
      const storyId = response?.data?.A_ID;
      setCreateStoryModalOpen(false);
      setFormValues(initialFormValues);
      if (storyId) {
        navigate(`/story/${storyId}`);
      }
    } catch (error) {
      console.error(error);
      toast.error('Error creating story', error);
    } finally {
      setCreateStoryLoading(false);
    }
  };

  const handleOpenInfoModal = async (id, setInfoModalData, openInfoModal, closeSidePanel) => {
    // Optimistically open the modal with minimal data so UI is responsive
    setInfoModalData((prev) => {
      if (prev?.story?.A_ID === id) {
        return prev;
      }
      return {
        story: {
          A_ID: id,
        },
      };
    });

    openInfoModal();
    if (typeof closeSidePanel === 'function') {
      closeSidePanel();
    }

    setGlobalLoading(true);
    try {
      const response = await getApiCall(endPoints.stories.storyInfo, {
        story_id: id,
      });
      if (response) {
        setInfoModalData(response?.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setGlobalLoading(false);
    }
  };

  const handleAddInternalLink = async (id, type) => {
    try {
      await postApiCall(endPoints.storiesPrepare.addStoryInternalLink, {
        story_id: story_id,
        related_story_id: id,
        link: !type,
      });
      fetchStories();
      toast.success('Linked Article Updated');
      dispatch(fetchRelatedStories(story_id));
    } catch (error) {
      console.log('something went wrong', error);
    }
  };


  useEffect(() => {
    setLoading(true);
    setStoriesData([]);
    fetchStories();
  }, [
    memoizedFilters,
    currentPage,
    activeFilterId,
    activeAddInternalLinksButton,
    refreshFilters,
    itemsPerPage,
    fetchStories
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      apiCallInProgressRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (storiesData?.length > 0) {
      const transformedData = storiesData?.map((item) => ({
        id: item.A_ID,
        headline: item.A_NAME || item.A_TITLE || '--',
        date: item.A_LASTEDITED || '--',
        actionStatus: 'Allow',
        checkout_status: item.checkout_status,
        checked_out_by: item.checked_out_by,
        permissions: item.permissions,
        is_linked_to_story: item.is_linked_to_story,
      }));
      setTableData(transformedData);
    }
  }, [storiesData]);


  const memoizedFetchStories = useCallback(fetchStories, [
    activeFilterId,
    memoizedFilters,
    currentPage,
    itemsPerPage,
    activeAddInternalLinksButton,
    story_id
  ]);


  const { 
    lastUpdated: lastSilentUpdate,
    forceRefresh: forceSilentRefresh,
    isTabVisible
  } = useSilentRefresh({
    fetchFunction: memoizedFetchStories,
    fetchParams: {},
    interval: SILENT_REFRESH_INTERVAL, 
    enabled: !!activeFilterId && !loading,
    respectVisibility: true, // Enable tab visibility awareness
    onDataReceived: (result) => {
   
      if (result?.data && JSON.stringify(result.data) !== JSON.stringify(storiesData)) {
        setStoriesData(result.data);
        setTotalPages(result?.pagination?.total_pages || 1);
      }
    }
  });
  
  return {
    storiesData,
    loading,
    globalLoading,
    createStoryLoading,
    totalPages,
    tableData,
    fetchStories,
    handlePageChange,
    handleCheckout,
    createStory,
    handleOpenInfoModal,
    handleAddInternalLink,
    lastSilentUpdate,
    forceSilentRefresh,
    isTabVisible,
  };
}; 