import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe, deleteApiCallSafe, putApiCallSafe } from './methods';

export const getContentTypes = async (params, errorHandler= null) => {
  return await getApiCallSafe(endPoints.admin.getContentTypes, params, true, errorHandler);
};

export const createContentType = async (data) => {
  return await postApiCallSafe(endPoints.admin.createContentType, data);
};

export const deleteContentType = async (params, errorHandler= null) => {
  return await deleteApiCallSafe(endPoints.admin.deleteContentType, params, errorHandler);
};

export const updateContentType = async (data, errorHandler = null) => {
  return await putApiCallSafe(endPoints.admin.updateContentType, data, errorHandler);
};

export const showContentType = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.showContentType, params, false, errorHandler);
};