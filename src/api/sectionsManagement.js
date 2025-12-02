import { endPoints } from './endpoints';
import { getApiCallSafe, postApiCallSafe, putApiCallSafe } from './methods';

export const fetchSectionDetailsById = async (id, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getSectionDetailsById, { id }, false, errorHandler);
};

export const fetchSubSectionById = async (id, errorHandler = null) => {
  return await getApiCallSafe(endPoints.admin.getSubSectionById, { id }, false, errorHandler);
};

export const addSection = async (payload, errorHandler = null) => {
  return await postApiCallSafe(endPoints.admin.addSectionManagement, payload, {}, errorHandler);
};

export const updateSection = async (payload, errorHandler = null) => {
  return await putApiCallSafe(endPoints.admin.updateSectionManagement, payload, errorHandler);
};

export const addSubSection = async (formData, errorHandler = null) => {
  return await postApiCallSafe(
    endPoints.admin.addSubSection,
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } },
    errorHandler
  );
};

export const updateSubSection = async (formData, errorHandler = null) => {
  return await putApiCallSafe(
    endPoints.admin.updateSubSection,
    formData,
    errorHandler,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );
};

export const fetchPublications = async (errorHandler = null) => {
  return await getApiCallSafe(endPoints.storiesPrepare.publications, undefined, false, errorHandler);
};

export const updateSectionChannels = async (payload, errorHandler = null) => {
  return await putApiCallSafe(endPoints.admin.updateSectionManagement, payload, errorHandler);
};