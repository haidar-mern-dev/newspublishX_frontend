import { endPoints } from './endpoints';
import { deleteApiCallSafe, getApiCallSafe, postApiCallSafe, putApiCallSafe } from './methods';

export const getAdAgencies = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdAgencies,
    params,
    true,
    errorHandler
  );
};

export const addAdAgency = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdAgencies,
    payload,
    {},
    errorHandler
  );
};

export const editAdAgency = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.editAdAgencies,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdAgency = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdAgencies,
    payload,
    errorHandler
  );
};

export const getAdCategories = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdCategories,
    params,
    true,
    errorHandler
  );
};

export const addAdCategory = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdCategories,
    payload,
    {},
    errorHandler
  );
};

export const editAdCategory = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.editAdCategories,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdCategory = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdCategories,
    payload,
    errorHandler
  );
};

export const getAdPages = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdPage,
    params,
    true,
    errorHandler
  );
};

export const addAdPage = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdPage,
    payload,
    {},
    errorHandler
  );
};

export const editAdPage = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.editAdPage,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdPage = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdPage,
    payload,
    errorHandler
  );
};

// ===================================
// ADS LIST & SEARCH
// ===================================

export const getAdsSearchList = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.print.getAdsSearchList,
    params,
    true,
    errorHandler
  );
};

export const getAdsCategoriesList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.print.getAdsCategoriesList,
    null,
    false,
    errorHandler
  );
};

export const getAdsClientList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.print.getAdsClientList,
    null,
    false,
    errorHandler
  );
};

// ===================================
// AD STATUS MANAGEMENT
// ===================================

export const getAdStatus = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdStatus,
    params,
    true,
    errorHandler
  );
};

export const addAdStatus = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdStatus,
    payload,
    {},
    errorHandler
  );
};

export const updateAdStatus = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.updateAdStatus,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdStatus = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdStatus,
    payload,
    errorHandler
  );
}; 