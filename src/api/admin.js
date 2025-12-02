import { endPoints } from './endpoints';
import {
  getApiCall,
  postApiCall,
  putApiCall,
  deleteApiCall,
  getApiCallSafe,
  postApiCallSafe,
  deleteApiCallSafe,
  putApiCallSafe,
} from './methods';

export const getImageStatus = (params) => {
  return getApiCall(endPoints.admin.getImageStatus, params);
};

export const setImageStatus = (payload) => {
  return postApiCall(endPoints.admin.addImageStatus, payload);
};

export const integrationCategories = (params) => {
  return getApiCall(endPoints.admin.integrationCategories, params);
};

// export const updateImageStatus = (payload) => {
//   return serverClient.post(endPoints.admin.imageStatus, payload);
// };
export const deleteMultiSizePresets = (params) => {
  return deleteApiCall(endPoints.admin.deleteMultiSizePresets, params);
};

export const getMacrosWithPagination = (params, allowPagination) => {
  return getApiCall(
    endPoints.admin.getMacrosWithPagination,
    params,
    allowPagination
  );
};

export const notificationsChannels = (params, allowPagination) => {
  return getApiCall(
    endPoints.admin.notificationsChannels,
    params,
    allowPagination
  );
};

export const addNotifcationsChannel = (payload) => {
  return postApiCall(endPoints.admin.addNotificationsChannel, payload);
};

export const deleteNotificationChannel = (params) => {
  return deleteApiCall(endPoints.admin.deleteChannelNotification, params);
};

export const getNotificationData = (params) => {
  return getApiCall(endPoints.admin.getNotificationData, params);
};
export const updateChannel = (payload) => {
  return putApiCall(endPoints.admin.updateChannel, payload);
};

export const createMacro = (payload) => {
  return postApiCall(endPoints.admin.createMacro, payload);
};

export const getMacrosPresets = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getMacrosPresets, params, false, errorHandler);
};

export const showMacroManagement = (params) => {
  return getApiCall(endPoints.admin.showMacroManagement, params);
};

export const deleteMacro = (params) => {
  return deleteApiCall(endPoints.admin.deleteMacro, params);
};

export const updateMacro = (payload) => {
  return putApiCall(endPoints.admin.updateMacro, payload);
};
export const duplicateSizePresets = (payload) => {
  return postApiCall(endPoints.admin.duplicateSizePresets, payload);
};
export const addPreset = (payload) => {
  return postApiCall(endPoints.admin.addPreset, payload);
};

export const getAiAssistantData = (params, allowPagination) => {
  return getApiCall(
    endPoints.admin.getAiAssistantData,
    params,
    allowPagination
  );
};

export const saveAiAssistant = (payload) => {
  return postApiCall(endPoints.admin.saveAiAssistant, payload);
};

export const updateAiAssistant = (payload) => {
  return putApiCall(endPoints.admin.updateAiAssistant, payload);
};

export const getAiFullData = (params) => {
  return getApiCall(endPoints.admin.getAiFullData, params);
};

export const AiAssistantDelete = (params) => {
  return deleteApiCall(endPoints.admin.AiAssistantDelete, params);
};

export const getConfigurationData = (params) => {
  return getApiCall(endPoints.admin.getConfigurationData, params);
};

export const updateConfigurationData = (params) => {
  return putApiCall(endPoints.admin.updateConfigurationData, params);
};

export const getCompanyDetails = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getCompanyDetails, params, false, errorHandler);
};
export const updateCompanyDetails = (params, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.updateCompanyDetails, params, {}, errorHandler);
};
export const getConfigurationsCategories = (params) => {
  return getApiCall(endPoints.admin.getConfigurationsCategories, params, true);
};
export const getConfigurationsCategoriesDropdownList = () => {
  return getApiCall(endPoints.admin.getConfigurationsCategoriesDropdownList);
};
export const getAdHosts = (params, allowPagination) => {
  return getApiCall(endPoints.admin.getAdHosts, params, allowPagination);
};
export const addAdHost = (payload) => {
  return postApiCall(endPoints.admin.addAdHost, payload);
};
export const showAdhostFullDetail = (params) => {
  return getApiCall(endPoints.admin.showAdhostFullDetail, params);
};

export const updateAdHost = (payload) => {
  return putApiCall(endPoints.admin.updateAdHost, payload);
};

export const deleteAdHost = (params) => {
  return deleteApiCall(endPoints.admin.deleteAdHost, params);
};

export const updateConfigValue = (params) => {
  return putApiCall(endPoints.admin.updateConfigValue, params);
};

export const syncConfigValue = () => {
  return postApiCall(endPoints.admin.syncConfiguration);
};

export const getAdFieldsList = (params) => {
  return getApiCall(endPoints.admin.getAdFieldsList, params, true);
};

export const updateAdField = (payload) => {
  return putApiCall(endPoints.admin.updateAdField, payload);
};

export const changeActivateStatus = (payload) => {
  return postApiCall(endPoints.admin.changeActivateStatus, payload);
};



export const getSections = (params) => {
  return getApiCall(endPoints.admin.getAllSections, params);
};

//News Basket
export const addNewsBasket = (payload) => {
  return postApiCall(endPoints.admin.addNewsBasket, payload);
};

export const getNewsBasket = (params) => {
  return getApiCall(endPoints.admin.getNewsBasket, params, true);
};

export const deleteNewsBasket = (params) => {
  return deleteApiCall(endPoints.admin.deleteNewsBasket, params);
};

export const updateNewsBasket = (payload) => {
  return putApiCall(endPoints.admin.updateNewsBasket, payload);
};

export const getNewsManager = (params) => {
  return getApiCall(endPoints.admin.getNewsManager, params, true);
};


export const getStoryTypes = (params) => {
  return getApiCall(endPoints.admin.getStoryTypes, params);
};


//Rate Card
export const showAuthorRateCard = (params) => {
  return getApiCall(endPoints.admin.showAuthorRateCard, params);
};

export const storeAuthorRateCard = (payload) => {
  return postApiCall(endPoints.admin.storeAuthorRateCard, payload);
};

export const updateAuthorRateCard = (payload) => {
  return putApiCall(endPoints.admin.updateAuthorRateCard, payload);
};

export const getRateCardList = (params) => {
  return getApiCall(endPoints.admin.getRateCard, params, true);
};

export const deleteRateCard = (params) => {
  return deleteApiCall(endPoints.admin.deleteRateCard, params);
};


//Broadcast Message
export const getBroadcastMessage = () => {
  return getApiCall(endPoints.admin.getBroadcastMessage);
};

export const updateBroadcastMessage = (payload) => {
  return putApiCall(endPoints.admin.updateBroadcastMessage, payload);
};


//Ads Sizes
export const getAdsSizes = (params) => {
  return getApiCall(endPoints.admin.getAdsSizes, params, true);
};

export const showAdsSizes = (params) => {
  return getApiCall(endPoints.admin.showAdsSizes, params);
};

export const deleteAdsSizes = (params) => {
  return deleteApiCall(endPoints.admin.deleteAdsSizes, params);
};

export const getChannelsList = (params) => {
  return getApiCall(endPoints.stories.getPublication, params);
};

export const addAdsSize = (payload) => {
  return postApiCall(endPoints.admin.addAdsSize, payload);
};

export const updateAdsSizes = (payload) => {
  return putApiCall(endPoints.admin.updateAdsSizes, payload);
};

// ai stylebook
export const getAiStylebooks = (params) => {
  return getApiCall(endPoints.admin.getAiStylebooks, params, true);
};

export const addAiStylebook = (payload) => {
  return postApiCall(endPoints.admin.addAiStylebooks, payload);
};

export const deleteAiStylebook = (id) => {
  return deleteApiCall(endPoints.admin.deleteAiStylebooks, {id: id});
};

export const updateAiStylebook = (payload) => {
  return putApiCall(endPoints.admin.updateAiStylebooks, payload);
};

export const generatePrompt = (payload) => {
  return postApiCall(endPoints.admin.generatePrompt, payload);
};

// news press rule
export const getNewsPressRules = (params) => {
  return getApiCall(endPoints.admin.getNewsPressRules, params, true);
};

export const deleteNewsPressRule = (id) => {
  return deleteApiCall(endPoints.admin.deleteNewsPressRules, {id: id});
};

// manage story types
export const getArticleTypes = (params) => {
  return getApiCall(endPoints.admin.getArticleTypes, params, true);
};

export const deleteArticleType = (id) => {
  return deleteApiCall(endPoints.admin.deleteArticleTypes, {id: id});
};

export const addArticleType = (payload) => {
  return postApiCall(endPoints.admin.addArticleTypes, payload);
};

export const updateArticleType = (payload) => {
  return putApiCall(endPoints.admin.updateArticleTypes, payload);
};


// Api configuration
export const fetchApiConfigList = (params) => {
  return getApiCallSafe(endPoints.admin.apiConfigList, params, true)
}

export const fetchApiOptions = () => {
  return getApiCallSafe(endPoints.admin.apiTypeOptions)
}

export const createApiConfig = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.createApiConfig, payload, true, errorHandler)
}

export const deleteApiConfig = (params, errorHandler = null) => {
  return deleteApiCallSafe(endPoints.admin.deleteApiConfig, params, true, errorHandler)
}

export const fetchApiConfigById = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getApiConfigById, params, true, errorHandler)
}

export const updateApiConfig = (payload, errorHandler = null) => {
  return putApiCallSafe(endPoints.admin.updateApiConfig, payload, true, errorHandler)
}

// Social Media Platform Sizes
export const getSocialMediaPlatformSizes = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getSocialMediaPlatformSizes, params, true, errorHandler);
};

export const getSocialMediaPlatformSizesById = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getSocialMediaPlatformSizesById, params, false, errorHandler);
};

export const addSocialMediaPlatformSizes = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.addSocialMediaPlatformSizes, payload, {}, errorHandler);
};

export const updateSocialMediaPlatformSizes = (payload, errorHandler = null) => {
  return putApiCallSafe(endPoints.admin.updateSocialMediaPlatformSizes, payload, {}, errorHandler);
};

export const deleteSocialMediaPlatformSizes = (params, errorHandler = null) => {
  return deleteApiCallSafe(endPoints.admin.deleteSocialMediaPlatformSizes, params, {}, errorHandler);
};

// File Upload Extensions
export const getFileUploadExtensions = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getFileUploadExtensions, params, true, errorHandler);
};

export const addFileUploadExtensions = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.addFileUploadExtensions, payload, {}, errorHandler);
};

export const getFileUploadExtensionsById = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getFileUploadExtensionsById, params, false, errorHandler);
};

export const updateFileUploadExtensions = (payload, errorHandler = null) => {
  return putApiCallSafe(endPoints.admin.updateFileUploadExtensions, payload, {}, errorHandler);
};

export const deleteFileUploadExtensions = (params, errorHandler = null) => {
  return deleteApiCallSafe(endPoints.admin.deleteFileUploadExtensions, params, {}, errorHandler);
};

export const getMimeType = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getMimeType, params, true, errorHandler);
};


// Language Management
export const getLanguageManagement = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getLanguageManagement, params, true, errorHandler);
};

export const addLanguageManagement = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.addLanguageManagement, payload, {}, errorHandler);
};

export const deleteLanguageManagement = (params, errorHandler = null) => {
  return deleteApiCallSafe(endPoints.admin.deleteLanguageManagement, params, {}, errorHandler);
};

export const updateLanguageManagement = (payload, errorHandler = null) => {
  return putApiCallSafe(endPoints.admin.updateLanguageManagement, payload, {}, errorHandler);
};

export const getLanguageManagementById = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getLanguageManagementById, params, false, errorHandler);
};

export const syncLanguageManagement = (params, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.syncLanguageManagement, params, {}, errorHandler);
};

// Author Management
export const addAuthor = (payload, errorHandler = null) => {
  const config = payload instanceof FormData ? {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  } : {};
  
  return postApiCallSafe(endPoints.admin.addAuthor, payload, config, errorHandler);
};

export const updateAuthor = (payload, errorHandler = null) => {
  const config = payload instanceof FormData ? {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  } : {};
  
  return postApiCallSafe(endPoints.admin.updateAuthor, payload, config, errorHandler);
};


export const getAuthorsManagement = (params, allowPagination = true) => {
  return getApiCall(endPoints.admin.getAuthorManagement, params, allowPagination);
};

export const getAuthorData = (params) => {
  return getApiCall(endPoints.admin.getAuthorData, params);
};

export const deactivateAuthors = (payload) => {
  return postApiCall(endPoints.admin.authorDeactivate, payload);
};

export const activateAuthors = (payload) => {
  return postApiCall(endPoints.admin.authorActivate, payload);
};

export const deleteAuthors = (params) => {
  return deleteApiCall(endPoints.admin.deleteAuthor, params);
};

export const addAuthorsToPublication = (payload) => {
  return postApiCall(endPoints.admin.addAuthorToPublication, payload);
};

export const removeAuthorsFromPublication = (payload) => {
  return postApiCall(endPoints.admin.removeAuthorFromPublication, payload);
};

// Role Management
export const getRolesData = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getManagementRole, params, true, errorHandler);
};

export const addRole = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.addRole, payload, {}, errorHandler);
};

export const duplicateRole = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.duplicateRole, payload, {}, errorHandler);
};

export const deleteRole = (params, errorHandler = null) => {
  return deleteApiCallSafe(endPoints.admin.deleteRole, params, {}, errorHandler);
};

export const getInheritanceOptions = (errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getPrivilegeInheritance, {}, false, errorHandler);
};

export const getLeftMenu = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getLeftMenu, params, true, errorHandler);
};

export const getRoleDetailsPrivilege = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getRoleDetailsPrivilege, params, true, errorHandler);
};

export const updateRole = async (payload, handleApiError) => {
  try {
    const response = await putApiCall(endPoints.admin.updateRole, payload);
    return response;
  } catch (error) {
    handleApiError(error);
    return { success: false, message: error.message };
  }
};

export const updateRolePrivilege = (payload, errorHandler = null) => {
  return putApiCallSafe(endPoints.admin.updateRolePrivilege, payload, {}, errorHandler);
};

//Duplicate Manager
export const getDuplicateManager = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getDuplicateManager, params, true, errorHandler);
};

export const deleteManagerItem = (params, errorHandler = null) => {
  return deleteApiCallSafe(endPoints.admin.deleteDuplicateManager, params, {}, errorHandler);
};

export const getSubSections = (errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.getSubSections, {}, true, errorHandler);
};

export const showDuplicateManager = (params, errorHandler = null) => {
  return getApiCallSafe(endPoints.admin.showDuplicateManager, params, false, errorHandler);
};

export const addNewPreset = (payload, errorHandler = null) => {
  return postApiCallSafe(endPoints.admin.addNewPreset, payload, {}, errorHandler);
};

export const updateDuplicateManagerData = (payload, errorHandler = null) => {
  return putApiCallSafe(endPoints.admin.updateDuplicateManager, payload, {}, errorHandler);
};

//Menu Setting
export const getMenuSettings = async () => {
  const response = await getApiCallSafe(endPoints.admin.getMenuSetting);
  return response;
};

export const updateMenuSetting = async (payload) => {
  const response = await putApiCallSafe(endPoints.admin.menuSettingAction, payload);
  return response;
};

// ===================================
// USER MANAGEMENT
// ===================================

export const getUserInfo = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.user.getUserInfo,
    params,
    false,
    errorHandler
  );
};

export const getUserList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getUserList,
    null,
    false,
    errorHandler
  );
};

export const getRoles = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getRoles,
    null,
    false,
    errorHandler
  );
};

// ===================================
// ROLE SECTION MANAGEMENT
// ===================================

export const getManageRolesSection = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getManageRolesSection,
    params,
    true,
    errorHandler
  );
};

export const updateManageRolesSection = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.updateManageRolesSection,
    payload,
    {},
    errorHandler
  );
};

// ===================================
// ABOUT
// ===================================

export const getAbout = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.about.about,
    null,
    false,
    errorHandler
  );
};

// ===================================
// AUTHOR MANAGEMENT
// ===================================

export const getAuthorManagement = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAuthorManagement,
    params,
    true,
    errorHandler
  );
};

export const getAdminChannelsList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdminChannelsList,
    null,
    false,
    errorHandler
  );
};

export const getAdminOrganizationalList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdminOrganizationalList,
    null,
    false,
    errorHandler
  );
};

// ===================================
// NEWS MANAGEMENT
// ===================================

export const getNewsBasketsList = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.news.newsBasketsList,
    params,
    true,
    errorHandler
  );
};

export const setFavourite = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.news.setFavourite,
    payload,
    {},
    errorHandler
  );
};

export const getProvidersDashboard = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.newsProviders,
    null,
    false,
    errorHandler
  );
};

// ===================================
// AD MANAGEMENT
// ===================================

export const getAdProducts = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdProducts,
    params,
    true,
    errorHandler
  );
};

export const addAdProduct = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdProducts,
    payload,
    {},
    errorHandler
  );
};

export const editAdProduct = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.editAdProducts,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdProduct = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdProducts,
    payload,
    errorHandler
  );
};

export const getAdRepresentatives = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdRepresentatives,
    params,
    true,
    errorHandler
  );
};

export const addAdRepresentative = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdRepresentatives,
    payload,
    {},
    errorHandler
  );
};

export const editAdRepresentative = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.editAdRepresentatives,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdRepresentative = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdRepresentatives,
    payload,
    errorHandler
  );
};

export const getAdTypes = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdTypes,
    params,
    true,
    errorHandler
  );
};

export const addAdType = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdTypes,
    payload,
    {},
    errorHandler
  );
};

export const editAdType = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.editAdTypes,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdType = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdTypes,
    payload,
    errorHandler
  );
};

export const getAdClients = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getAdClients,
    params,
    true,
    errorHandler
  );
};

export const addAdClient = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addAdClients,
    payload,
    {},
    errorHandler
  );
};

export const editAdClient = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.editAdClients,
    payload,
    {},
    errorHandler
  );
};

export const deleteAdClient = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteAdClients,
    payload,
    errorHandler
  );
};

// ===================================
// CHANNEL MANAGEMENT
// ===================================

export const getChannelManager = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getChannelManager,
    params,
    true,
    errorHandler
  );
};

export const addChannelManager = (payload, errorHandler = null) => {
  return postApiCallSafe(
    endPoints.admin.addChannelManager,
    payload,
    {},
    errorHandler
  );
};

export const deleteChannelManager = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteChannelManager,
    payload,
    errorHandler
  );
};

export const updateChannelManagerStatus = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.udpateChannelManagerStatus,
    payload,
    errorHandler
  );
};

export const getChannelTypesList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getChannelTypesList,
    null,
    false,
    errorHandler
  );
};

export const getCropManager = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getCropManager,
    params,
    true,
    errorHandler
  );
};

export const deleteCropManager = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteCropManager,
    payload,
    errorHandler
  );
};

// ===================================
// SECTION MANAGEMENT
// ===================================

export const getSectionManagement = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getSectionManagement,
    params,
    true,
    errorHandler
  );
};

export const deleteSectionManagement = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteSectionManagement,
    payload,
    errorHandler
  );
};

export const reorderSectionManagement = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.reorderSectionManagement,
    null,
    false,
    errorHandler
  );
};

export const sectionModificationTime = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.sectionModificationTime,
    payload,
    {},
    errorHandler
  );
};

export const getSubSection = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getSubSection,
    params,
    false,
    errorHandler
  );
};

export const deleteSubSection = (payload, errorHandler = null) => {
  return deleteApiCallSafe(
    endPoints.admin.deleteSubSection,
    payload,
    errorHandler
  );
};

export const subSectionModificationTime = (payload, errorHandler = null) => {
  return putApiCallSafe(
    endPoints.admin.subSectionModificationTime,
    payload,
    {},
    errorHandler
  );
};

// ===================================
// EDIT CHANNEL MANAGER SPECIFIC FUNCTIONS
// ===================================

export const getChannelManagerById = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getChannelManagerById,
    params,
    false,
    errorHandler
  );
};

export const updateChannelManager = (payload, errorHandler = null, config = {}) => {
  return putApiCallSafe(
    endPoints.admin.updateChannelManager,
    payload,
    errorHandler,
    config
  );
};

export const getMacrosList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getMacrosList,
    null,
    false,
    errorHandler
  );
};

export const getPageStatus = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.pageStatus,
    null,
    false,
    errorHandler
  );
};

export const getTemplateList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.templateList,
    null,
    false,
    errorHandler
  );
};

export const getAmendoPresets = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.amendoPresets,
    null,
    false,
    errorHandler
  );
};

export const getArticleStatus = (errorHandler = null) => {
  return getApiCallSafe(
    "endPoints.admin.getArticleStatus77",
    null,
    false,
    errorHandler
  );
};

export const getStoryCategoriesList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.getStoryCategoriesList,
    null,
    false,
    errorHandler
  );
};

export const getNpressPresetList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.npressPresetList,
    null,
    false,
    errorHandler
  );
};

export const getEditionList = (params, errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.editionList,
    params,
    false,
    errorHandler
  );
};

export const getDocumentSizePresetList = (errorHandler = null) => {
  return getApiCallSafe(
    endPoints.admin.documentSizePresetList,
    null,
    false,
    errorHandler
  );
};

