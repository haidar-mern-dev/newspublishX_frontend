import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe, putApiCallSafe, deleteApiCallSafe } from './methods';

export const fetchMediaCmsCategory = async (params, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getMediaCmsCategory, params, true, errorHandler);
};

export const addMediaCmsCategory = async (payload, errorHandler = null) => {
  return await postApiCallSafe(endPoints.admin.addMediaCmsCategory, payload, {}, errorHandler);
};

export const updateMediaCmsCategory = async (payload, errorHandler = null) => {
  return await putApiCallSafe(endPoints.admin.updateMediaCmsCategory, payload, errorHandler);
};

export const deleteMediaCmsCategory = async (id, errorHandler = null) => {
  return await deleteApiCallSafe(endPoints.admin.deleteMediaCmsCategory, { id }, errorHandler);
};
