import { toast } from "sonner";
import { endPoints } from "../../../api/endpoints";
import { getApiCallSafe, putApiCallSafe } from "../../../api/methods";
import {
  setNonAdminAllowedHomePageList,
  setLanguage,
  setNonAdminArticleFlagsList,
  setNonAdminArticleStatusList,
  setNonAdminChannelList,
  setNonAdminFilterList,
  setNonAdminNewsFilterList,
  setNonAdminSectionList,
  setNonAdminSubSectionList,
  setNonAdminAdHostsList,
  setNonAdminAllowedMediaStatusesList,
  setNonAdminPageStatusesList
} from "../../../store/actions/dropdownActions";

// Profile data fetch
export const fetchProfileData = async (
  formik,
  language,
  allowedHomePageList,
  adHosts,
  allowedMediaStatuses,
  pageStatuses,
  channels,
  sections,
  articleStatus,
  subSections
) => {
  const response = await getApiCallSafe(endPoints.user.getMyProfile);

  if (response && response.data) {
    const data = response.data;
    // Import MapValues from formikForm.js
    const { MapValues } = await import('./formikForm');
    MapValues(
      formik,
      data,
      language,
      allowedHomePageList,
      adHosts,
      allowedMediaStatuses,
      pageStatuses,
      channels,
      sections,
      articleStatus,
      subSections,
    );
    return { success: true, data };
  }
  toast.error('Something went wrong while fetching profile data');
  return { success: false };
}

// Update profile
export const updateProfile = async (payload) => {
  const response = await putApiCallSafe(endPoints.user.updateMyProfile, payload);
  if (response?.success) {
    toast.success('Profile updated successfully');
    return { success: true };
  } else {
    toast.error('Something went wrong while updating profile');
    return { success: false };
  }
}

// Language fetch
export const fetchLanguage = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.stories.getLanguages);
  if (res?.success) {
    dispatch(setLanguage(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Channel fetch
export const fetchNonAdminChannel = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
  if (res?.success) {
    dispatch(setNonAdminChannelList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Section fetch
export const fetchNonAdminSection = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.storiesPrepare.sections);
  if (res?.success) {
    dispatch(setNonAdminSectionList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Sub-section fetch
export const fetchNonAdminSubSection = async (dispatch, id) => {
  const res = await getApiCallSafe(
    endPoints.stories.getSubSection,
    {
      section_id: id
    }
  );
  if (res?.success) {
    dispatch(setNonAdminSubSectionList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Article status fetch
export const fetchNonAdminArticleStatus = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.storiesPrepare.statuses);
  if (res?.success) {
    dispatch(setNonAdminArticleStatusList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Article flag fetch
export const fetchNonAdminArticleFlag = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.storiesPrepare.articleFlags);
  if (res?.success) {
    dispatch(setNonAdminArticleFlagsList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong 789');
    return { success: false };
  }
}

// Filters fetch
export const fetchNonAdminFilters = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.filters.getStoryFilters);
  if (res?.success) {
    dispatch(setNonAdminFilterList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// News filters fetch
export const fetchNonAdminNewsFilters = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.filters.getNewsFilters);
  if (res?.success) {
    dispatch(setNonAdminNewsFilterList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Allowed home page list fetch
export const fetchAllowedHomePageList = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.user.getAllowedHomePageList);
  if (res?.success) {
    dispatch(setNonAdminAllowedHomePageList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// AD hosts fetch
export const fetchAdHosts = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.adHosts.getAdHosts);
  if (res?.success) {
    dispatch(setNonAdminAdHostsList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Allowed media statuses fetch
export const fetchAllowedMediaStatuses = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.media.allowedStatuses);
  if (res?.success) {
    dispatch(setNonAdminAllowedMediaStatusesList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Page statuses fetch
export const fetchPageStatuses = async (dispatch) => {
  const res = await getApiCallSafe(endPoints.pageStatuses.getPageStatuses);
  if (res?.success) {
    dispatch(setNonAdminPageStatusesList(res?.data));
    return { success: true };
  } else {
    toast.error(res?.message || 'Something went wrong');
    return { success: false };
  }
}

// Coordinated data fetching - fetches all required data and then calls MapValues
export const fetchAllRequiredData = async (dispatch, formik, currentState) => {
  const {
    language = [],
    channels = [],
    sections = [],
    articleStatus = [],
    articlesFlag = [],
    filters = [],
    newsFilters = [],
    allowedHomePageList = [],
    adHosts = [],
    allowedMediaStatuses = [],
    pageStatuses = [],
  } = currentState;

  // Create an array of fetch promises for all required data
  const fetchPromises = [];

  // Only fetch if data is not already available
  if (language?.length === 0) {
    fetchPromises.push(fetchLanguage(dispatch));
  }
  if (channels?.length === 0) {
    fetchPromises.push(fetchNonAdminChannel(dispatch));
  }
  if (sections?.length === 0) {
    fetchPromises.push(fetchNonAdminSection(dispatch));
  }
  if (articlesFlag?.length === 0) {
    fetchPromises.push(fetchNonAdminArticleFlag(dispatch));
  }
  if (articleStatus?.length === 0) {
    fetchPromises.push(fetchNonAdminArticleStatus(dispatch));
  }
  if (filters?.length === 0) {
    fetchPromises.push(fetchNonAdminFilters(dispatch));
  }
  if (newsFilters?.length === 0) {
    fetchPromises.push(fetchNonAdminNewsFilters(dispatch));
  }
  if (allowedHomePageList?.length === 0) {
    fetchPromises.push(fetchAllowedHomePageList(dispatch));
  }
  if (adHosts?.length === 0) {
    fetchPromises.push(fetchAdHosts(dispatch));
  }
  if (allowedMediaStatuses?.length === 0) {
    fetchPromises.push(fetchAllowedMediaStatuses(dispatch));
  }
  if (pageStatuses?.length === 0) {
    fetchPromises.push(fetchPageStatuses(dispatch));
  }

  // Wait for all required data to be fetched
  if (fetchPromises.length > 0) {
    await Promise.all(fetchPromises);
  }

  // Now fetch profile data and call MapValues
  const profileResponse = await getApiCallSafe(endPoints.user.getMyProfile);
  
  if (profileResponse && profileResponse.data) {
    const data = profileResponse.data;
    
    // Import MapValues from formikForm.js
    const { MapValues } = await import('./formikForm');
    
    // Get the updated state after all fetches
    const updatedState = {
      language: language?.length > 0 ? language : [], // This will be updated in Redux
      channels: channels?.length > 0 ? channels : [],
      sections: sections?.length > 0 ? sections : [],
      articleStatus: articleStatus?.length > 0 ? articleStatus : [],
      articlesFlag: articlesFlag?.length > 0 ? articlesFlag : [],
      filters: filters?.length > 0 ? filters : [],
      newsFilters: newsFilters?.length > 0 ? newsFilters : [],
      allowedHomePageList: allowedHomePageList?.length > 0 ? allowedHomePageList : [],
      adHosts: adHosts?.length > 0 ? adHosts : [],
      allowedMediaStatuses: allowedMediaStatuses?.length > 0 ? allowedMediaStatuses : [],
      pageStatuses: pageStatuses?.length > 0 ? pageStatuses : [],
      subSections: [], // We don't wait for subSections as per requirement
    };

    MapValues(
      formik,
      data,
      updatedState.language,
      updatedState.allowedHomePageList,
      updatedState.adHosts,
      updatedState.allowedMediaStatuses,
      updatedState.pageStatuses,
      updatedState.channels,
      updatedState.sections,
      updatedState.articleStatus,
      updatedState.subSections,
    );
    
    return { success: true, data: profileResponse.data };
  }
  
  toast.error('Something went wrong while fetching profile data');
  return { success: false };
}
