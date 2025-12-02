import { endPoints } from './endpoints';
import { deleteApiCallSafe, getApiCallSafe, postApiCallSafe, putApiCallSafe } from './methods';

// ===================================
// STORY ACTIONS & STATUS MANAGEMENT
// ===================================

export const getStoriesActions = (params, errorHandler) => {
  return getApiCallSafe(
    endPoints.stories.storiesAction,
    params,
    false,
    errorHandler
  );
};

export const changeStoryStatus = (payload, errorHandler) => {
  return postApiCallSafe(
    endPoints.stories.changeStoryStatus,
    payload,
    {},
    errorHandler
  );
};

export const storyCheckout = (payload, errorHandler) => {
  return postApiCallSafe(
    endPoints.stories.storyCheckout,
    payload,
    {},
    errorHandler
  );
};

export const duplicateArticle = (payload, errorHandler) => {
  return postApiCallSafe(
    endPoints.stories.duplicateArticle,
    payload,
    {},
    errorHandler
  );
};

export const getStoryComparison = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.storyComparison, params, false, errorHandler);
};

export const getStoryRevisionLogs = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.storyRevisionLogs, params, false, errorHandler);
};

export const compareRevisionLogs = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.compareRevisionLogs, params, false, errorHandler);
};

export const postponeStory = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.postponeStory, payload, {}, errorHandler);
};

export const mergeStories = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.mergeStories, payload, {}, errorHandler);
};

export const getStoryData = (params, errorHandler) => {
  return getApiCallSafe(
    endPoints.stories.getStoryData,
    params,
    false,
    errorHandler
  );
};

export const getStoryInfo = (storyId, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.stories.storyInfo,
    { story_id: storyId },
    false,
    errorHandler
  );
};

export const getStoryNavigation = (storyId, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.navigation.storyNavigation,
    { story_id: storyId },
    false,
    errorHandler
  );
};

export const autoSaveStory = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.stories.autoSaveStory,
    payload,
    {},
    errorHandler
  );
};

// ===================================
// STORY COMMENTS MANAGEMENT
// ===================================

export const addStoryComments = (payload, errorHandler) => {
  return postApiCallSafe(
    endPoints.stories.addStoryComments,
    payload,
    {},
    errorHandler
  );
};

export const getStoryComments = (storyId, errorHandler) => {
  return getApiCallSafe(
    `${endPoints.stories.getStoryComments}?story_id=${storyId}`,
    {},
    false,
    errorHandler
  );
};

export const deleteStoryComments = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.deleteStoryComments, payload, {}, errorHandler);
};

export const editStoryComment = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.editStoryComment, payload, {}, errorHandler);
};

export const updateStoryReadStatus = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.updateStoryReadStatus, payload, {}, errorHandler);
};

// ===================================
// STORY CONTENT & MEDIA MANAGEMENT
// ===================================

export const getStoryContentPages = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getStoryContentPages, params, false, errorHandler);
};

export const getPublication = (errorHandler) => {
  return getApiCallSafe(endPoints.stories.getPublication, {}, false, errorHandler);
};

export const getSection = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getSection, params, false, errorHandler);
};

export const getSubSection = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getSubSection, params, false, errorHandler);
};

export const storyCategoresData = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.storyCategoresData, params, false, errorHandler);
};

export const storyRelatedMedia = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.storyRelatedMedia, params, false, errorHandler);
};

export const generalPrepareStoryForm = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.generalPrepareStoryForm, params, false, errorHandler);
};

// ===================================
// EVENTS MANAGEMENT
// ===================================

export const createEvent = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.createEvent, payload, {}, errorHandler);
};

export const getEvents = (params, allowPagination, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getEvents, params, allowPagination, errorHandler);
};

export const searchEvents = (body, allowPagination, errorHandler) => {
  return postApiCallSafe(endPoints.stories.searchEvents, body, { allowPagination }, errorHandler);
};

export const getEventCount = (errorHandler) => {
  return getApiCallSafe(endPoints.stories.eventCount, {}, false, errorHandler);
};

export const allEvents = (errorHandler) => {
  return getApiCallSafe(endPoints.stories.allEvents, {}, false, errorHandler);
};

export const showEventDetails = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.showEventDetails, params, false, errorHandler);
};

export const eventLogs = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.eventLogs, params, false, errorHandler);
};

export const getEventRelatedTasks = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.eventRelatedTasks, params, false, errorHandler);
};

export const getEventRelatedArticles = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.eventRelatedArticles, params, false, errorHandler);
};

// ===================================
// TASKS MANAGEMENT
// ===================================

export const getAllTasks = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getAllTasks, params, false, errorHandler);
};

export const getMyGroupTasks = (errorHandler) => {
  return getApiCallSafe(endPoints.stories.getMyGroupTasks, {}, false, errorHandler);
};

export const getMyTasks = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getMyTasks, params, false, errorHandler);
};

export const createTask = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.createTask, payload, {}, errorHandler);
};

export const deleteTask = (params, errorHandler) => {
  return deleteApiCallSafe(endPoints.stories.deleteTask, params, errorHandler);
};

// ===================================
// POLLS MANAGEMENT
// ===================================

export const savePoll = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.stories.savePoll, payload, {}, errorHandler);
};

// ===================================
// GROUPS & USERS MANAGEMENT
// ===================================

export const getGroups = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getGroups, params, false, errorHandler);
};

export const getUserList = (params, errorHandler) => {
  return getApiCallSafe(endPoints.stories.getUserList, params, false, errorHandler);
};

export const storiesTextAI = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.stories.storiesTextAI, payload, {}, errorHandler);
};

// Check if story is eligible for publishing
export const storyEligibilityCheck = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.stories.checkStoryEligibility, params, false, errorHandler);
};

// Save story and then publish it
export const publishStory = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.stories.publishStory, payload, {}, errorHandler);
};

// Update/Save story with detailed payload
export const updateStory = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.stories.updateStory, payload, {}, errorHandler);
};


export const getStoriesList = (params, errorHandler = null) => {
  return postApiCallSafe(endPoints.stories.list, params, true, errorHandler);
};

export const convertToExistingArticle = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.news.convertToExistingStory, payload, {}, errorHandler);
};

export const convertToNewArticle = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.news.convertToArticle,
    payload,
    {},
    errorHandler
  );
};

export const getSimilarData = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.stories.getSimilarData,
    params,
    false,
    errorHandler
  );
};

// ===================================
// PUBLICATIONS & PAGES
// ===================================

export const getPublications = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.storiesPrepare.publications,
    null,
    false,
    errorHandler
  );
};

export const getPageNumbers = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.stories.getPageNumbers,
    null,
    false,
    errorHandler
  );
};

// ===================================
// EVENTS & TASKS
// ===================================

export const createNewStory = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.stories.createNewStory,
    payload,
    {},
    errorHandler
  );
};

// ===================================
// LANGUAGES
// ===================================

export const getLanguages = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.stories.getLanguages,
    null,
    false,
    errorHandler
  );
};

export const getAiStylebooksList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAiStylebooksList,
    null,
    false,
    errorHandler
  );
};

export const linkArticleToEvent = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.event.linkArticleToEvent,
    payload,
    {},
    errorHandler
  );
};

export const createArticleEvent = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.event.createArticleEvent,
    payload,
    {},
    errorHandler
  );
};

export const updateArticleEvent = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.event.updateArticleEvent,
    payload,
    {},
    errorHandler
  );
};

export const updateTask = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.stories.updateTask,
    payload,
    {},
    errorHandler
  );
};
