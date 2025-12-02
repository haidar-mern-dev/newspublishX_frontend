import { endPoints } from './endpoints';
import { getApiCall, postApiCall, postApiCallSafe } from './methods';

export const getPages = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getPages, params);
};

export const addPage = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.addPage, payload);
};

export const getPageTypes = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getPagetypes, params);
};

export const getChannels = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getChannels, params);
};

export const getCommons = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getCommons, params);
};

export const getCommonsData = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getCommonsData, params);
};

export const addCommonsdata = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.addCommonsdata, payload);
};

export const getChannelGlobalSettings = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getChannelGlobalSettings, params);
};

export const getComponents = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getComponents, params);
};

export const getComponentData = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getComponentData, params);
};

export const getTemplateComponents = () => {
  return getApiCall(endPoints.DigitalBuilder.getTemplateComponents);
};
export const cloneTemplateComponent = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.cloneTemplateComponent, payload);
};

export const updateComponent = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.updateComponent, payload);
};

export const addComponent = (paylaod) => {
  return postApiCall(endPoints.DigitalBuilder.addComponent, paylaod);
};

export const getPageData = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getPageData, params);
};

export const getPageLayoutDirections = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getPageLayoutDirections, params);
};

export const getNewsletterTypes = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getNewsletterTypes, params);
};

export const getRelatedSections = (params) => {
  return getApiCall(
    endPoints.DigitalBuilder.getAvailableRelatedSections,
    params
  );
};
export const getRelatedSubsections = (params) => {
  return getApiCall(
    endPoints.DigitalBuilder.getAvailableRelatedSubsections,
    params
  );
};
export const updatePage = (paylaod) => {
  return postApiCall(endPoints.DigitalBuilder.updatePage, paylaod);
};

export const getPageWidgets = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getPageWidgets, params);
};
export const updateWidgetsLayout = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.updateWidgetsLayout, payload);
};

export const getGlobalSettingFields = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getGlobalSettingFields, params);
};

export const getChannelRouting = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getChannelRouting, params);
};

export const updateChannelRouting = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.updateChannelRouting, payload);
};

export const deletePage = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.deletePage, payload);
};

export const manageGlobalFiles = (channel, payload = {}) => {
  return postApiCall(endPoints.DigitalBuilder.manageGlobalFiles(channel), payload);
};

export const uploadGlobalFile = (channelId, file, errorHandler = null) => {
  const formData = new FormData();
  formData.append('file', file);
  
  return postApiCall(
    endPoints.DigitalBuilder.manageGlobalFiles(channelId),
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } },
    errorHandler
  );
};

export const uploadFileToPath = (channelId, file, path, errorHandler = null) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('path', path);
  formData.append('channel_id', channelId);
  
  return postApiCallSafe(
    endPoints.DigitalBuilder.uploadFile,
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } },
    errorHandler
  );
};

export const getGlobalFilesUrl = (channelId) => {
  return endPoints.DigitalBuilder.manageGlobalFiles(channelId);
};
export const duplicatePage = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.duplicatePage, payload);
};

export const getElementTypes = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getElementTypes, params);
};

export const getPageNavigationSections = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getPageNavigationSections, params);
};

export const updateGlobalSetting = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.updateGlobalSetting, payload);
};

export const duplicateWidget = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.duplicateWidget, payload);
};

export const getSection = (params) => {
  return getApiCall(endPoints.stories.getSection, params);
};

export const deleteWidget = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.deleteWidget, payload);
};

export const getWidgetLinkAvailablePages = (params) => {
  return getApiCall(
    endPoints.DigitalBuilder.getWidgetLinkAvailablePages,
    params
  );
};

export const saveWidget = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.saveWidget, payload);
};

export const getWidget = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getWidget, params);
};

export const getAuthors = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getAuthors, params);
};

export const getMenu = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getMenu, params);
};

export const getWidgetNewsData = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getWidgetNewsData, params);
};

export const searchStaticWidgetStories = (payload) => {
  return postApiCall(
    endPoints.DigitalBuilder.searchStaticWidgetStories,
    payload
  );
};

export const getPageStaticWidgetStories = (params) => {
  return getApiCall(
    endPoints.DigitalBuilder.getPageStaticWidgetStories,
    params
  );
};

export const getSubSection = (params) => {
  return getApiCall(endPoints.stories.getSubSection, params);
};

export const saveStaticStories = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.saveStaticStories, payload);
};
export const getSubsectionChild = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getSubsectionChild, params);
};
export const getMenuData = (params) => {
  return getApiCall(endPoints.DigitalBuilder.getMenuData, params);
};

export const componentRevisions = (params) => {
  return getApiCall(endPoints.DigitalBuilder.componentRevisions, params);
};


export const convertToLaravelBable = (payload) => {
  return postApiCall(endPoints.DigitalBuilder.convertToLaravelBable, payload);
};