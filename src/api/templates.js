import { getApiCall, postApiCall, postApiCallSafe } from "./methods";
import { endPoints } from "./endpoints";

export const getSectionList = () => {
  return getApiCall(endPoints.stories.getSection);
};

export const getPageList = () => {
  return getApiCall(endPoints.stories.getPageNumbers);
};

export const getChannelList = () => {
  return getApiCall(endPoints.stories);
};

export const getTemplateTypes = () => {
  return getApiCall(endPoints.templates.getTemplates);
};

export const uploadTemplate = (data) => {
  const config = {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  };
  return postApiCall(endPoints.templates.uploadTemplate, data, config);
};

export const assignTemplate = (data) => {
  return postApiCall(endPoints.templates.assignTemplate, data);
};  

export const getTemplatesData = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.templates.getTemplates, payload, true, errorHandler);
};

export const getPageLibrariesData = (payload, errorHandler) => {
  return postApiCallSafe(endPoints.PublishWindow.getPageLibraries, payload, true, errorHandler);
};