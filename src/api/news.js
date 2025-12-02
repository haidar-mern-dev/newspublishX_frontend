import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe } from './methods';

// ===================================
// NEWS MANAGEMENT
// ===================================

export const getFilterCategories = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.news.getFilterCategories,
    params,
    false,
    errorHandler
  );
};

export const archiveNews = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.news.archiveNews,
    payload,
    {},
    errorHandler
  );
}; 