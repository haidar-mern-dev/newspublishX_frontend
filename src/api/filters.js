import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe } from './methods';

// ===================================
// FILTERS MANAGEMENT
// ===================================

export const getFilters = (filterCategory, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.filters.storiesFilter,
    { filter_category: filterCategory },
    false,
    errorHandler
  );
};

export const getFiltersForm = (filterCategory, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.filters.filterContent,
    { filter_category: filterCategory },
    false,
    errorHandler
  );
};

export const updateFilterOrder = (order, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.filters.filtersOperation,
    { filter_ids: order },
    {},
    errorHandler
  );
};

export const deleteFilter = (filterId, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.filters.filtersOperation,
    { filter_id: filterId },
    {},
    errorHandler
  );
};

export const createFilter = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.filters.filtersOperation,
    payload,
    {},
    errorHandler
  );
};

export const updateFilter = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.filters.filtersOperation,
    payload,
    {},
    errorHandler
  );
};

// ===================================
// FILTER CATEGORIES MANAGEMENT
// ===================================

export const getFilterCategories = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.filters.getFilterCategories,
    {},
    false,
    errorHandler
  );
};

export const setFilterFavourite = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.filters.setFavourite,
    payload,
    {},
    errorHandler
  );
};

// ===================================
// NEWS FILTERS MANAGEMENT
// ===================================

export const getNewsFilters = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.filters.getNewsFilters,
    {},
    false,
    errorHandler
  );
};

export const getManageFiltersPrivilege = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getManageFiltersPrivilege,
    {},
    false,
    errorHandler
  );
};

export const updateManageFiltersPrivilege = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.updateManageFiltersPrivilege,
    payload,
    {},
    errorHandler
  );
}; 