import { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { 
  getMediaList, 
  reserveMedia, 
  deliverMedia, 
  updateMediaStatus, 
  deleteMedia,
  getMediaStatuses
} from '../api/media';
import { postApiCall } from '../api/methods';
import { closeInfoModal } from '../store/actions/listActions';
import { setMediaStatusOptions } from '../store/actions/storiesMediaActions';
import { SILENT_REFRESH_INTERVAL } from '../utils/constants';
import { transformedCreateStoryData } from '../utils/storiesMediaUtils/storiesUtils';
import useSilentRefresh from './useSilentRefresh';

export const useMediaData = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const mediaFilters = useSelector((state) => state.storiesMedia.mediaFilters);
  const { activeFilterId, listType } = useSelector((state) => state.list);
  const refreshFilters = useSelector((state) => state.list.refreshFilters);
  const statusOptions = useSelector(
    (state) => state.dropdown.dropdownData.mediaStatuses
  );

  const memoizedMediaFilters = useMemo(
    () => mediaFilters,
    [JSON.stringify(mediaFilters)]
  );
  
  // Prevent infinite loops by tracking if API call is in progress
  const apiCallInProgressRef = useRef(false);
  const abortControllerRef = useRef(null);

  const [mediaData, setMediaData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalLoading, setGlobalLoading] = useState(false);
  const [createStoryLoading, setCreateStoryLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedItems, setSelectedItems] = useState([]);

  const fetchMediaList = async (options = {}) => {
    console.log("fetchMediaList called - activeFilterId:", activeFilterId, "listType:", listType, "options:", options);
    
    // Basic validation checks
    if (!activeFilterId || listType !== 'media') {
      console.log("fetchMediaList EARLY RETURN - activeFilterId:", activeFilterId, "listType:", listType);
      return;
    }
    
    // Set loading state first (skip for silent refresh)
    const showLoading = !options.silentRefresh;
    if (showLoading) {
      setLoading(true);
      setMediaData([]); // Clear data to show skeleton
      console.log("Media Loading set to TRUE");
    }
    
    // Allow silent refresh to bypass the in-progress check, but manual calls should proceed
    if (apiCallInProgressRef.current && options.silentRefresh) return;
    
    // Cancel previous request if it exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Create new AbortController for this request
    abortControllerRef.current = new AbortController();
    apiCallInProgressRef.current = true;
    try {
      const apiOptions = { signal: abortControllerRef.current.signal };
      
      const response = await getMediaList({
        filter_id: activeFilterId || '',
        channel_ids: memoizedMediaFilters?.channel_id?.map(
          (item) => item.value
        ),
        section_id: memoizedMediaFilters?.section_id?.map((item) => item.value),
        status_id: memoizedMediaFilters?.status?.value,
        retouched:
          memoizedMediaFilters?.retouched?.value === '1'
            ? true
            : memoizedMediaFilters?.retouched?.value === '0'
            ? false
            : '',
        search_criteria: memoizedMediaFilters?.search_criteria,
        from_date: memoizedMediaFilters?.from_date,
        to_date: memoizedMediaFilters?.to_date,
        pages: memoizedMediaFilters?.page_numbers?.value,
        page: currentPage,
        per_page: 100,
      }, null, apiOptions);
      
      // Only update state if the request wasn't aborted
      if (!abortControllerRef.current?.signal.aborted) {
        setMediaData(response?.data || []);
        setTotalPages(response?.pagination?.total_pages || 1);
      }
    } catch (error) {
      // Don't log error if request was aborted
      if (error.name !== 'AbortError') {
        console.error('Error fetching media:', error);
      }
    } finally {
      apiCallInProgressRef.current = false;
      if (showLoading) setLoading(false);
    }
  };

  const fetchStatusOptions = async () => {
    try {
      const response = await getMediaStatuses();
      if (response.success) {
        dispatch(setMediaStatusOptions(response.data));
      }
    } catch (error) {
      console.error('Error fetching status options:', error);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Close info modal when pagination changes
    dispatch(closeInfoModal());
  };

  const handleReserveMedia = async (mediaId) => {
    try {
      const response = await reserveMedia({
        media_id: mediaId,
      });
      if (response.success) {
        toast.success('Media reserved successfully');
        fetchMediaList();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error reserving media:', error);
      toast.error('Failed to reserve media');
      return false;
    }
  };

  const handleDeliverMedia = async (mediaData) => {
    try {
      const response = await deliverMedia({
        media_id: mediaData.im_files_id,
        title: mediaData.im_files_title,
        description: mediaData.im_files_description,
        captured_on: mediaData.im_files_captured_on,
        caption: mediaData.im_files_caption,
        keywords: mediaData.im_files_keywords,
        status: mediaData.im_files_status,
        language: mediaData.im_files_language,
        type: mediaData.im_files_type,
        categories: mediaData.im_files_categories,
        cms_category: mediaData.im_files_cms_category,
        file: mediaData.im_files_file,
      });
      if (response.success) {
        toast.success('Media delivered successfully');
        fetchMediaList();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error delivering media:', error);
      toast.error('Failed to deliver media');
      return false;
    }
  };

  const handleStatusChange = async (mediaId, statusId) => {
    try {
      const response = await updateMediaStatus({
        media_id: mediaId,
        media_status: statusId,
      });
      if (response.success) {
        toast.success('Media status updated successfully');
        fetchMediaList();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating media status:', error);
      toast.error('Failed to update media status');
      return false;
    }
  };

  const handleDeleteMedia = async (mediaId) => {
    try {
      await deleteMedia({
        media_id: mediaId,
      });
      toast.success('Media deleted successfully');
      fetchMediaList();
      return true;
    } catch (error) {
      console.error('Error deleting media:', error);
      toast.error(error?.message || 'Error deleting media');
      return false;
    }
  };

  const handleBulkStatusChange = async (newStatus) => {
    if (selectedItems.length === 0) return false;
    
    const selectedOption = statusOptions?.find(
      (option) => option.IMG_STA_NAME === newStatus.label
    );

    if (selectedOption) {
      const statusId = selectedOption.IMG_STA_ID;
      setGlobalLoading(true);

      try {
        const response = await postApiCall(
          endPoints.media.statusChangeMulti,
          {
            media_ids: selectedItems,
            media_status: statusId,
          }
        );

        if (response.success) {
          toast.success(
            `Status updated successfully for ${selectedItems.length} `
          );
          fetchMediaList();
          setSelectedItems([]);
          return true;
        } else {
          toast.error('Failed to update media status');
          return false;
        }
      } catch (error) {
        console.error('Error updating bulk media status:', error);
        toast.error('Failed to update media status');
        return false;
      } finally {
        setGlobalLoading(false);
      }
    }
    return false;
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

  const toggleItem = (e, item) => {
    e.stopPropagation();
    if (selectedItems.includes(item)) {
      setSelectedItems(
        selectedItems.filter((selectedItem) => selectedItem !== item)
      );
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const toggleAll = () => {
    if (selectedItems?.length === mediaData?.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems([...mediaData.map((item) => item.im_files_id)]);
    }
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  // Initialize status options if not loaded
  useEffect(() => {
    if (statusOptions.length === 0) {
      fetchStatusOptions();
    }
  }, [statusOptions]);

  // Fetch media list when filters or page changes
  useEffect(() => {
    setLoading(true);
    setMediaData([]);
    fetchMediaList();
  }, [memoizedMediaFilters, currentPage, activeFilterId, refreshFilters]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      apiCallInProgressRef.current = false;
    };
  }, []);

  const memoizedFetchMediaList = useCallback(fetchMediaList, [
    activeFilterId,
    listType,
    memoizedMediaFilters,
    currentPage
  ]);


  const { 
    lastUpdated: lastSilentUpdate,
    forceRefresh: forceSilentRefresh,
    isTabVisible
  } = useSilentRefresh({
    fetchFunction: memoizedFetchMediaList,
    fetchParams: {},
    interval: SILENT_REFRESH_INTERVAL, 
    enabled: !!activeFilterId && !loading,
    respectVisibility: true,
    onDataReceived: (result) => {
   
      if (result?.data && JSON.stringify(result.data) !== JSON.stringify(mediaData)) {
        setMediaData(result.data);
        setTotalPages(result?.pagination?.total_pages || 1);
      }
    }
  });
  
  return {
    mediaData,
    loading,
    globalLoading,
    createStoryLoading,
    totalPages,
    currentPage,
    selectedItems,
    statusOptions,
    fetchMediaList,
    handlePageChange,
    handleReserveMedia,
    handleDeliverMedia,
    handleStatusChange,
    handleDeleteMedia,
    handleBulkStatusChange,
    createStory,
    toggleItem,
    toggleAll,
    clearSelection,
    lastSilentUpdate,
    forceSilentRefresh,
    isTabVisible,
  };
}; 