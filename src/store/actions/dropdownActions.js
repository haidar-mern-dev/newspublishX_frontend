import { endPoints } from '../../api/endpoints';
import { getApiCallSafe } from '../../api/methods';

export const setDropdownData = (data) => ({
  type: 'SET_DROPDOWN_DATA',
  payload: data,
});

export const setDropdownLoading = (isLoading) => ({
  type: 'SET_DROPDOWN_LOADING',
  payload: isLoading,
});

export const setUserList = (data) => ({
  type: 'SET_USER_LIST',
  payload: data,
});

export const setLogList = (data) => ({
  type: 'SET_LOG_LIST',
  payload: data,
});

export const setRolesList = (data) => ({
  type: 'SET_ROLES_LIST',
  payload: data,
});

export const setUserLogList = (data) => ({
  type: 'SET_USER_LOG_LIST',
  payload: data,
});

export const setDropdownRelatedStories = (data) => ({
  type: 'UPDATE_RELATED_STORIES',
  payload: data,
});

export const setDropdownAdminChannelsList = (data) => ({
  type: 'SET_ADMIN_CHANNELS_LIST',
  payload: data,
});

export const setDropdownAdminOrganizationList = (data) => ({
  type: 'SET_ADMIN_ORGANIZATION_LIST',
  payload: data,
});

export const setDropdownCountriesList = (data) => ({
  type: 'SET_COUNTRIES_LIST',
  payload: data,
});

export const setDropdownChannelsList = (data) => ({
  type: 'SET_CHANNELS_LIST',
  payload: data,
});

export const setDropdownSectionList = (data) => ({
  type: 'SET_SECTION_LIST',
  payload: data,
});

export const setDropdownAuthorsList = (data) => ({
  type: 'SET_AUTHORS_LIST',
  payload: data,
});

export const setDropdownAdStatusList = (data) => ({
  type: 'SET_AD_STATUS_LIST',
  payload: data,
});

export const setDropdownTaskStatusList = (data) => ({
  type: 'SET_TASK_STATUS_LIST',
  payload: data,
});

export const setDropdownPageStatusList = (data) => ({
  type: 'SET_PAGE_STATUS_LIST',
  payload: data,
});

export const setDropdownUserGroupList = (data) => ({
  type: 'SET_USER_GROUP_LIST',
  payload: data,
});

export const setDropdownNewsStatusList = (data) => ({
  type: 'SET_NEWS_STATUS_LIST',
  payload: data,
});

export const setDropdownArticleStatusList = (data) => ({
  type: 'SET_ARTICLE_STATUS_LIST',
  payload: data,
});

export const setDropdownCategoriesStatusList = (data) => ({
  type: 'SET_CATEGORIES_STATUS_LIST',
  payload: data,
});

export const setDropdownImageStatusList = (data) => ({
  type: 'SET_IMAGE_STATUS_LIST',
  payload: data,
});

export const setDropdownAiStylebooksList = (data) => ({
  type: 'SET_AI_STYLEBOOKS_LIST',
  payload: data,
});

export const setCategoriesLinkToList = (data) => ({
  type: 'SET_CATEGORIES_LINK_TO_LIST',
  payload: data,
});

export const setCategoriesChannelTypeList = (data) => ({
  type: 'SET_CATEGORIES_CHANNEL_TYPE_LIST',
  payload: data,
});
export const setDropdownCategoriesTypesList = (data) => ({
  type: 'SET_CATEGORIES_TYPES_LIST',
  payload: data,
});

export const setNewsFilterList = (data) => ({
  type: 'SET_NEWS_FILTER_LIST',
  payload: data,
});

export const setChannelType = (data) => ({
  type: 'SET_CHANNELS_TYPE',
  payload: data,
});

export const setLanguage = (data) => ({
  type: 'SET_LANGUAGE',
  payload: data,
});

export const setMacrosList = (data) => ({
  type: 'SET_MACROS_LIST',
  payload: data,
});

export const setMacrosPresetList = (data) => ({
  type: 'SET_MACROS_PRESET_LIST',
  payload: data,
});

export const setStoryTemplateList = (data) => ({
  type: 'SET_STORY_TEMPLATE_LIST',
  payload: data,
});

export const setReTouchImages = (data) => ({
  type: 'SET_RE_TOUCH_IMAGES',
  payload: data,
});

export const setNPressPresetList = (data) => ({
  type: 'SET_N_PRESS_PRESET_LIST',
  payload: data,
});

export const setEditionList = (data) => ({
  type: 'SET_EDITION_LIST',
  payload: data,
});

export const setDocumentSizePresetList = (data) => ({
  type: 'SET_DOCUMENT_SIZE_PRESET_LIST',
  payload: data,
});

export const setStoryStatusList = (data) => ({
  type: 'SET_STORY_STATUS_LIST',
  payload: data,
});

export const setApiList = (data) => ({
  type: 'SET_API_LIST',
  payload: data,
});

export const setSectionByChannelIdList = (data) => ({
  type: 'SET_SECTION_BY_CHANNEL_ID_LIST',
  payload: data,
});

export const setNonAdminChannelList = (data) => ({
  type: 'SET_NON_ADMIN_CHANNEL_LIST',
  payload: data,
});

export const setNonAdminSectionList = (data) => ({
  type: 'SET_NON_ADMIN_SECTION_LIST',
  payload: data,
});

export const setNonAdminSubSectionList = (data) => ({
  type: 'SET_NON_ADMIN_SUB_SECTION_LIST',
  payload: data,
});

export const setNonAdminArticleStatusList = (data) => ({
  type: 'SET_NON_ADMIN_ARTICLE_STATUS_LIST',
  payload: data,
});

export const setNonAdminArticleFlagsList = (data) => ({
  type: 'SET_NON_ADMIN_ARTICLE_FLAGS_LIST',
  payload: data,
});

export const setNonAdminFilterList = (data) => ({
  type: 'SET_NON_ADMIN_FILTER_LIST',
  payload: data,
});

export const setNonAdminAllowedHomePageList = (data) => ({
  type: 'SET_NON_ADMIN_ALLOWED_HOME_PAGE_LIST',
  payload: data,
});

export const setNonAdminAdHostsList = (data) => ({
  type: 'SET_NON_ADMIN_AD_HOSTS_LIST',
  payload: data,
});

export const setNonAdminAllowedMediaStatusesList = (data) => ({
  type: 'SET_NON_ADMIN_ALLOWED_MEDIA_STATUSES_LIST',
  payload: data,
});

export const setNonAdminPageStatusesList = (data) => ({
  type: 'SET_NON_ADMIN_PAGE_STATUSES_LIST',
  payload: data,
});

export const setNonAdminNewsFilterList = (data) => ({
  type: 'SET_NON_ADMIN_NEWS_FILTER_LIST',
  payload: data,
});

export const setArticleFlagsList = (data) => ({
  type: 'SET_ARTICLE_FLAGS_LIST',
  payload: data,
});

export const setAdHostList = (data) => ({
  type: 'SET_AD_HOST_LIST',
  payload: data,
});

export const setHomePageList = (data) => ({
  type: 'SET_HOME_PAGE_LIST',
  payload: data,
});

export const setAllowedCmsChannelList = (data) => ({
  type: 'SET_ALLOWED_CMS_CHANNEL_LIST',
  payload: data,
});

export const setAdminNewsFilterList = (data) => ({
  type: 'SET_ADMIN_NEWS_FILTER_LIST',
  payload: data,
});

export const setPageEditorPermissionList = (data) => ({
  type: 'SET_PAGE_EDITOR_PERMISSION_LIST',
  payload: data,
});

export const setAllowedFilterUserList = (data) => ({
  type: 'SET_ALLOWED_FILTER_USER_LIST',
  payload: data,
});

export const setAllowedFilterList = (data) => ({
  type: 'SET_ALLOWED_FILTER_LIST',
  payload: data,
});

export const setUserChannelNumberList = (data) => ({
  type: 'SET_USER_CHANNEL_NUMBER_LIST',
  payload: data,
});

export const setProvidersList = (data) => ({
  type: 'SET_PROVIDERS_LIST',
  payload: data,
});

export const setCreatorOptions = (data) => ({
  type: 'SET_CREATOR_OPTIONS',
  payload: data,
});

export const fetchDropdownData = (storyId) => async (dispatch) => {
  dispatch(setDropdownLoading(true));
  const endpoints = [
    endPoints.storiesPrepare.publications,
    endPoints.storiesPrepare.sections,
    endPoints.stories.statusOptions,
    endPoints.media.allowedStatuses,
    endPoints.storiesPrepare.allowedAuthors,
    endPoints.stories.getPageNumbers,
    endPoints.storiesPrepare.getStoryFlag,
    endPoints.stories.getStoryContentPages,
    endPoints.stories.storiesUsers,
    // endPoints.admin.getArticleStatus,
    // endPoints.admin.getUserList,
  ];

  let relatedStoriesResponse = { data: [] };
  if (storyId) {
    relatedStoriesResponse = await getApiCallSafe(
      endPoints.storiesPrepare.getRelatedStories,
      { story_id: storyId }
    );
  }
  const [
    channelsResponse,
    sectionsResponse,
    statusesResponse,
    mediaStatusesResponse,
    authorsResponse,
    pageNumbersResponse,
    storyFlagResponse,
    storyTypesResponse,
    userRolesResponse,
    // articleStatusResponse,
    // userListResponse,
  ] = await Promise.all(endpoints.map((endpoint) => getApiCallSafe(endpoint)));

  const dropdownData = {
    channels: channelsResponse?.data ?? [],
    sections: sectionsResponse?.data ?? [],
    statuses: statusesResponse?.data ?? [],
    mediaStatuses: mediaStatusesResponse?.data ?? [],
    authors: authorsResponse?.data ?? [],
    pageNumbers: pageNumbersResponse?.data ?? [],
    storyFlag: storyFlagResponse?.data ?? [],
    storyTypes: storyTypesResponse?.data ?? [],
    relatedStories: relatedStoriesResponse?.data ?? [],
    userRoles: userRolesResponse?.data ?? [],
    // articleStatus: articleStatusResponse?.data ?? [],
    // userList: userListResponse?.data ?? [],
  };

  dispatch(setDropdownData(dropdownData));
  dispatch(setDropdownLoading(false));
};

export const fetchRelatedStories = (storyId) => async (dispatch) => {
  dispatch(setDropdownLoading(true));
  const res = await getApiCallSafe(endPoints.storiesPrepare.getRelatedStories, {
    story_id: storyId,
  });
  dispatch(setDropdownRelatedStories(res?.data));
  dispatch(setDropdownLoading(false));
};
