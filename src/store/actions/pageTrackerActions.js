import { endPoints } from '../../api/endpoints';
import { getApiCallSafe } from '../../api/methods';

// Page Tracker Action Types
export const PAGE_TRACKER_REQUEST = 'PAGE_TRACKER_REQUEST';
export const PAGE_TRACKER_SUCCESS = 'PAGE_TRACKER_SUCCESS';
export const PAGE_TRACKER_FAILURE = 'PAGE_TRACKER_FAILURE';
export const SET_PAGE_TRACKER_FILTERS = 'SET_PAGE_TRACKER_FILTERS';
export const RESET_PAGE_TRACKER_FILTERS = 'RESET_PAGE_TRACKER_FILTERS';
export const SET_PAGE_TRACKER_AI_TOGGLE = 'SET_PAGE_TRACKER_AI_TOGGLE';
export const SET_PAGE_TRACKER_EXPANDED = 'SET_PAGE_TRACKER_EXPANDED';
export const SET_SELECTED_ARTICLE = 'SET_SELECTED_ARTICLE';
export const CLEAR_SELECTED_ARTICLE = 'CLEAR_SELECTED_ARTICLE';

// Action Creators
export const pageTrackerRequest = () => ({
  type: PAGE_TRACKER_REQUEST,
});

export const pageTrackerSuccess = (data) => ({
  type: PAGE_TRACKER_SUCCESS,
  payload: data,
});

export const pageTrackerFailure = (error) => ({
  type: PAGE_TRACKER_FAILURE,
  payload: error,
});

export const setPageTrackerFilters = (filters) => ({
  type: SET_PAGE_TRACKER_FILTERS,
  payload: filters,
});

export const resetPageTrackerFilters = () => ({
  type: RESET_PAGE_TRACKER_FILTERS,
});

export const setPageTrackerAIToggle = (isOpen) => ({
  type: SET_PAGE_TRACKER_AI_TOGGLE,
  payload: isOpen,
});

export const setPageTrackerExpanded = (isExpanded) => ({
  type: SET_PAGE_TRACKER_EXPANDED,
  payload: isExpanded,
});

export const setSelectedArticle = (articleData, pageData) => ({
  type: SET_SELECTED_ARTICLE,
  payload: {
    article: articleData,
    page: pageData,
  },
});

export const clearSelectedArticle = () => ({
  type: CLEAR_SELECTED_ARTICLE,
});

// Async Action Creator (Thunk)
export const fetchPageTrackerData = (params, handleApiError) => async (dispatch) => {
  dispatch(pageTrackerRequest());
  
  try {
    const response = await getApiCallSafe(
      endPoints.pageTracker.getPageTracker,
      params,
      false,
      handleApiError
    );

    if (response.success) {
      const mappedData = mapApiResponseToTrackerFormat(response.data);
      dispatch(pageTrackerSuccess(mappedData));
    } else {
      dispatch(pageTrackerFailure(response.error || 'Failed to fetch page tracker data'));
    }
  } catch (error) {
    dispatch(pageTrackerFailure(error.message || 'An error occurred while fetching data'));
  }
};

// Helper function to map API response to the expected format
const mapApiResponseToTrackerFormat = (apiData) => {
  if (!Array.isArray(apiData) || apiData.length === 0) {
    return [];
  }

  // Group pages by publication or any other criteria you prefer
  const groupedData = apiData.reduce((acc, page) => {
    const publicationName = page.publication?.PUB_NAME || 'Unknown Publication';
    
    if (!acc[publicationName]) {
      acc[publicationName] = {
        printTitle: `${publicationName} - ${page.section?.SEC_NAME || 'Unknown Section'}`,
        printImage: page.pma_jpeg || '/path/to/default/image.jpg',
        status: getStatusLabel(page.pma_status),
        pages: [],
      };
    }

    // Map each page to the expected format
    const mappedPage = {
      id: page.pma_id,
      pageID: page.pma_id.toString(),
      status: getStatusLabel(page.pma_status),
      title: extractMainArticleTitle(page.articles),
      publicationName: page.publication?.PUB_NAME || 'Unknown Publication',
      sectionName: page.section?.SEC_NAME || 'Unknown Section',
      assignedTo: 'N/A', // This might need to be mapped from the API response
      assignedBy: 'N/A', // This might need to be mapped from the API response
      pageNumber: page.page_name || `Page ${page.pma_page_number}`,
      size: 'Words', // This might need to be calculated or mapped
      images: extractPageImages(page),
      // Additional fields from API response
      jpeg: page.pma_jpeg,
      thumb: page.pma_thumb,
      pdf: page.pma_pdf,
      templateFile: page.pma_template_file,
      commentCount: page.pma_comment_count,
      deadline: page.pma_deadline,
      issueDate: page.pma_issue_date,
      articles: page.articles || [],
    };

    acc[publicationName].pages.push(mappedPage);
    return acc;
  }, {});

  return Object.values(groupedData);
};

// Helper function to get status label
const getStatusLabel = (statusCode) => {
  const statusMap = {
    0: 'For Publishing',
    1: 'Published',
    2: 'Draft',
    3: 'In Review',
    // Add more status mappings as needed
  };
  return statusMap[statusCode] || 'Unknown Status';
};

// Helper function to extract main article title
const extractMainArticleTitle = (articles) => {
  if (!articles || !Array.isArray(articles) || articles.length === 0) {
    return 'No Title';
  }
  
  // Get the first article's title from the nested array structure
  const firstArticleGroup = articles[0];
  if (Array.isArray(firstArticleGroup) && firstArticleGroup.length > 0) {
    return firstArticleGroup[0].A_TITLE || 'No Title';
  }
  
  return 'No Title';
};

// Helper function to extract images from page data
const extractPageImages = (page) => {
  const images = [];
  
  // Add page thumb and jpeg if available
  if (page.pma_thumb) images.push(page.pma_thumb);
  if (page.pma_jpeg) images.push(page.pma_jpeg);
  
  // Add article images
  if (page.articles && Array.isArray(page.articles)) {
    page.articles.forEach(articleGroup => {
      if (Array.isArray(articleGroup)) {
        articleGroup.forEach(article => {
          if (article.IMAGES && Array.isArray(article.IMAGES)) {
            article.IMAGES.forEach(img => {
              if (img.main_image_url) {
                images.push(img.main_image_url);
              }
            });
          }
        });
      }
    });
  }
  
  return images.slice(0, 5); // Limit to 5 images to avoid UI issues
}; 