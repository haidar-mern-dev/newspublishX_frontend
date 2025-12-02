import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe, putApiCallSafe, deleteApiCallSafe } from './methods';

export const fetchMediaDropboxCategory = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getMediaDropboxCategory, params, true, errorHandler);
};

export const addMediaDropboxCategory = async (payload, errorHandler = null) => {
  return await postApiCallSafe(endPoints.admin.addMediaDropboxCategory, payload, {}, errorHandler);
};

export const updateMediaDropboxCategory = async (payload, errorHandler = null) => {
  return await putApiCallSafe(endPoints.admin.updateMediaDropboxCategory, payload, errorHandler);
};

export const deleteMediaDropboxCategory = async (id, errorHandler = null) => {
  return await deleteApiCallSafe(endPoints.admin.deleteMediaDropboxCategory, { id }, errorHandler);
};
