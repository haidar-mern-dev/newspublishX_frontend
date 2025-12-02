import { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { endPoints } from '../api/endpoints';
import {
  getApiCallSafe,
  postApiCallSafe,
  deleteApiCallSafe,
} from '../api/methods';
import { useError } from '../contexts/ErrorContext';
import { closeInfoModal } from '../store/actions/listActions';
import { setPagination } from '../store/actions/storiesMediaActions';
import { getNewsIdsForUser, saveNewsIdForUser } from '../utils/client';
import { SILENT_REFRESH_INTERVAL } from '../utils/constants';
import {
  fetchDownloadNews,
  handleDownloadNewsResponse,
} from '../utils/storiesMediaUtils/storiesUtils';
import useSilentRefresh from './useSilentRefresh';

export const useNewsData = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { handleApiError, showSuccess, showError } = useError();

  const filters = useSelector((state) => state?.storiesMedia?.filters);
  const currentPage = useSelector((state) => state.storiesMedia.currentPage);
  const itemsPerPage = useSelector((state) => state.storiesMedia.itemsPerPage);
  const { activeFilterId, listType } = useSelector((state) => state.list);
  const refreshFilters = useSelector((state) => state.list.refreshFilters);
  const authId = localStorage.getItem('userId');

  // Create stable references for dependencies
  const filtersString = useMemo(() => JSON.stringify(filters), [filters]);
  const memoizedFilters = useMemo(() => filters, [filtersString]);
  const memoizedNewsIds = useMemo(() => getNewsIdsForUser(authId) || [], [authId]);
  const memoizedFixedTime = useMemo(() => new Date('02 May 2017 12:50'), []);

  // Prevent infinite loops by tracking if API call is in progress
  const apiCallInProgressRef = useRef(false);
  const abortControllerRef = useRef(null);

  const [totalPages, setTotalPages] = useState(1);
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalLoading] = useState(false);
  const [createStoryLoading, setCreateStoryLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [newStoriesCount, setNewStoriesCount] = useState(0);

  const fetchNewsList = useCallback(async (options = {}) => {
    
    // Basic validation checks
    if (!activeFilterId || listType !== 'news') {
      return;
    }
    
    // Set loading state first (skip for silent refresh)
    const showLoading = !options.silentRefresh;
    if (showLoading) {
      setLoading(true);
      setNewsData([]);
    }
    
    if (apiCallInProgressRef.current && options.silentRefresh) return;
  

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  
    // Create new AbortController for this request
    abortControllerRef.current = new AbortController();
    apiCallInProgressRef.current = true;
  
    const formattedDate = memoizedFilters.date
      ? new Date(memoizedFilters.date).toISOString().split('T')[0]
      : '';
  
    try {
      const response = await getApiCallSafe(
        endPoints.news.list,
        {
          filter_id: activeFilterId,
          page: currentPage,
          itemsPerPage: itemsPerPage,
          sort: memoizedFilters.sort?.value,
          date: formattedDate,
          ...(memoizedFilters?.search_criteria && (
            {search_in: {
            value: memoizedFilters?.search_criteria,
            key:memoizedFilters.search_in?.value}})),
        },
        true,
        handleApiError
      );
  
  
      // Only update state if the request wasn't aborted and was successful
      if (!abortControllerRef.current?.signal.aborted && response?.success) {
        const newResponse = response?.data?.map((item) => {
          const isNew =
            item.ni_date_created && new Date(item.ni_date_created) > memoizedFixedTime
              ? true
              : false;
          return {
            ...item,
            isNew: memoizedNewsIds.includes(item.ni_id) ? false : isNew,
          };
        });
  
        setNewsData(newResponse);
        setTotalPages(response?.pagination?.total_pages || 1);
      }
    } catch (error) {
      // Don't log error if request was aborted
      if (error.name !== 'AbortError') {
        console.error('Error fetching news:', error);
      }
    } finally {
      setLoading(false);
      apiCallInProgressRef.current = false;
    }
  }, [activeFilterId, listType, memoizedFilters, currentPage, itemsPerPage, handleApiError, memoizedFixedTime, memoizedNewsIds]);
  const handlePageChange = (page) => {
    dispatch(setPagination({ currentPage: page }));
    dispatch(closeInfoModal());
  };


  const handleDeleteNews = async (newsId) => {
    try {
      const response = await deleteApiCallSafe(
        endPoints.news.deleteNewsItem,
        { id: newsId },
        handleApiError
      );

      if (response?.success) {
        showSuccess('News deleted successfully');
        fetchNewsList(); // Refetch the list
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error deleting news:', error);
      return false;
    }
  };

  const handleDownloadNews = async (memoizedNewsIds) => {
    try {
      const response = await fetchDownloadNews(memoizedNewsIds);
      await handleDownloadNewsResponse(response);
      showSuccess('Download started successfully');
    } catch (error) {
      console.error('Error downloading news:', error);
      showError(error?.message || 'Error downloading news');
    }
  };

  const handleAddToNewsBasket = async (basketId, newsItemIds) => {
    try {
      const response = await postApiCallSafe(
        endPoints.news.addToNewsBasket,
        {
          basket_id: basketId,
          news_item_ids: newsItemIds,
        },
        {},
        handleApiError
      );

      if (response?.success) {
        //  refetch news

        fetchNewsList();
        showSuccess('Added to news basket successfully!');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding to news basket:', error);
      return false;
    }
  };

  const handleOpenInfoModal = async (
    data,
    setInfoModalData,
    openInfoModal,
    closeSidePanel
  ) => {
    try {
      const response = await getApiCallSafe(
        endPoints.news.singleNewsItem,
        { id: data?.ni_id || data?.id },
        false,
        handleApiError
      );

      if (response?.success) {
        saveNewsIdForUser(authId, data?.id || data?.ni_id);
        setInfoModalData(response?.data);
        openInfoModal();
        closeSidePanel();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error fetching news item:', error);
      return false;
    }
  };

  const handleCopyNewsItem = async (item) => {
    try {
      let inserted = false;

      // First, copy the headline as a header
      if (item?.headline || item?.ni_headline || item?.ni_title) {
        const headlineText =
          item?.headline || item?.ni_headline || item?.ni_title;

        // Dispatch custom event to insert headline
        window.dispatchEvent(
          new CustomEvent('insert-news-content', {
            detail: { type: 'headline', text: headlineText },
          })
        );

        inserted = true;
      }

      // Then copy the content as a paragraph
      if (item?.ni_content) {
        // Dispatch custom event to insert paragraph
        window.dispatchEvent(
          new CustomEvent('insert-news-content', {
            detail: { type: 'paragraph', text: item?.ni_content },
          })
        );

        showSuccess('News item copied to story successfully');
        inserted = true;
      }

      if (!inserted) {
        showError('No content available to copy');
      }

      return inserted;
    } catch (error) {
      console.error('Error copying news item:', error);
      showError('Failed to copy news item');
      return false;
    }
  };

  const createStory = async (
    formValues,
    initialFormValues,
    setFormValues,
    setCreateStoryModalOpen
  ) => {
    setCreateStoryLoading(true);
    try {
      const response = await postApiCallSafe(
        endPoints.stories.createNewStory,
        formValues,
        {},
        handleApiError
      );

      if (response?.success) {
        const storyId = response?.data?.A_ID;
        setCreateStoryModalOpen(false);
        setFormValues(initialFormValues);

        if (storyId) {
          showSuccess('Story created successfully!');
          navigate(`/story/${storyId}`);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error creating story:', error);
      return false;
    } finally {
      setCreateStoryLoading(false);
    }
  };

  // Update table data when news data changes
  useEffect(() => {
    if (newsData.length > 0) {
      setNewStoriesCount(0);
      const transformedData = newsData.map((item) => {
        const isNew =
          item.ni_date_created && new Date(item.ni_date_created) > memoizedFixedTime
            ? true
            : false;

        if (isNew && !memoizedNewsIds.includes(item.ni_id)) {
          setNewStoriesCount((prev) => prev + 1);
        }

        return {
          id: item?.ni_id,
          headline: item.ni_headline || item.ni_title || '--',
          ni_title: item.ni_title || '--',
          date: item.ni_date_created || '--',
          actionStatus: 'Allow',
          image: item.ni_image || '--',
          word_count: item.word_count,
          provider: item?.provider || '--',
          source: item.ni_source || '--',
          byline: item.ni_byline || '--',
          ni_content: item.ni_content || '--',
          isNew: memoizedNewsIds.includes(item.ni_id) ? false : isNew,
        };
      });

      setTableData(transformedData);
    }
  }, [newsData, memoizedNewsIds, memoizedFixedTime]);

  // Fetch news data when dependencies change
  useEffect(() => {
    if(location.pathname.includes('main_list/news_list')) {
      setLoading(true);
      setNewsData([]);
      fetchNewsList();
    }
  }, [memoizedFilters, currentPage, activeFilterId, refreshFilters, location.pathname]);

  // Function to count new news items
  const countNewNews = (data) => {
    if (!data || data.length === 0) return 0;

    let count = 0;
    data.forEach(item => {
      const isNew = item.ni_date_created && new Date(item.ni_date_created) > memoizedFixedTime ? true : false;
      if (isNew && !memoizedNewsIds.includes(item.ni_id)) {
        count++;
      }
    });
    setNewStoriesCount(count);
  };


  const memoizedFetchNewsList = useMemo(() => fetchNewsList, [fetchNewsList]);


  const {
    lastUpdated: lastSilentUpdate,
    forceRefresh: forceSilentRefresh,
    isTabVisible
  } = useSilentRefresh({
    fetchFunction: memoizedFetchNewsList,
    fetchParams: {},
    interval: SILENT_REFRESH_INTERVAL,
    enabled: !!activeFilterId && !loading,
    respectVisibility: true,
    onDataReceived: (result) => {

      if (result?.success && result?.data && JSON.stringify(result.data) !== JSON.stringify(newsData)) {
        const newResponse = result.data.map((item) => {
          const isNew = item.ni_date_created && new Date(item.ni_date_created) > memoizedFixedTime ? true : false;
          return {
            ...item,
            isNew: memoizedNewsIds.includes(item.ni_id) ? false : isNew,
          };
        });

        setNewsData(newResponse);
        setTotalPages(result?.pagination?.total_pages || 1);
        countNewNews(newResponse);
      }
    }
  });

  return {
    newsData,
    loading,
    globalLoading,
    createStoryLoading,
    totalPages,
    tableData,
    newStoriesCount,
    handlePageChange,
    handleDeleteNews,
    handleDownloadNews,
    handleAddToNewsBasket,
    handleOpenInfoModal,
    handleCopyNewsItem,
    createStory,
    fetchNewsList,
    lastSilentUpdate,
    forceSilentRefresh,
    isTabVisible,
    currentPage,
  };
};
