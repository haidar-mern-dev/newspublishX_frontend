import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { endPoints } from '../api/endpoints';
import { getApiCallSafe } from '../api/methods';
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
} from '../store/actions/dropdownActions';

/**
 * Custom hook for lazy loading profile API data
 * @returns {Object} API fetching methods and loading state
 */
const useProfileApi = () => {
  const dispatch = useDispatch();
  const [loadingStates, setLoadingStates] = useState({
    profile: false,
    language: false,
    channels: false,
    sections: false,
    subSections: false,
    articleStatus: false,
    articlesFlag: false,
    filters: false,
    newsFilters: false,
    allowedHomePageList: false,
    adHosts: false,
    allowedMediaStatuses: false,
    pageStatuses: false,
  });

  const setLoading = (key, isLoading) => {
    setLoadingStates(prev => ({
      ...prev,
      [key]: isLoading
    }));
  };

  // Cached data state to prevent duplicate calls
  const [fetchedData, setFetchedData] = useState({
    language: false,
    channels: false,
    sections: false,
    subSections: {},
    articleStatus: false,
    articlesFlag: false,
    filters: false,
    newsFilters: false,
    allowedHomePageList: false,
    adHosts: false,
    allowedMediaStatuses: false,
    pageStatuses: false,
  });

  /**
   * Fetch language data if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchLanguage = async () => {
    if (fetchedData.language) return true;
    
    setLoading('language', true);
    try {
      const res = await getApiCallSafe(endPoints.stories.getLanguages);
      if (res?.success) {
        dispatch(setLanguage(res?.data));
        setFetchedData(prev => ({ ...prev, language: true }));
        setLoading('language', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch languages');
        setLoading('language', false);
        return false;
      }
    } catch {
      toast.error('Error fetching languages');
      setLoading('language', false);
      return false;
    }
  };

  /**
   * Fetch channels data if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchChannels = async () => {
    if (fetchedData.channels) return true;
    
    setLoading('channels', true);
    try {
      const res = await getApiCallSafe(endPoints.storiesPrepare.publications);
      if (res?.success) {
        dispatch(setNonAdminChannelList(res?.data));
        setFetchedData(prev => ({ ...prev, channels: true }));
        setLoading('channels', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch channels');
        setLoading('channels', false);
        return false;
      }
    } catch {
      toast.error('Error fetching channels');
      setLoading('channels', false);
      return false;
    }
  };

  /**
   * Fetch sections data if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchSections = async () => {
    if (fetchedData.sections) return true;
    
    setLoading('sections', true);
    try {
      const res = await getApiCallSafe(endPoints.storiesPrepare.sections);
      if (res?.success) {
        dispatch(setNonAdminSectionList(res?.data));
        setFetchedData(prev => ({ ...prev, sections: true }));
        setLoading('sections', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch sections');
        setLoading('sections', false);
        return false;
      }
    } catch {
      toast.error('Error fetching sections');
      setLoading('sections', false);
      return false;
    }
  };

  /**
   * Fetch subsections data for a specific section
   * @param {number} sectionId - Section ID
   * @returns {Promise<boolean>} success state
   */
  const fetchSubSections = async (sectionId) => {
    if (!sectionId) return false;
    if (fetchedData.subSections[sectionId]) return true;
    
    setLoading('subSections', true);
    try {
      const res = await getApiCallSafe(endPoints.stories.getSubSection, { section_id: sectionId });
      if (res?.success) {
        dispatch(setNonAdminSubSectionList(res?.data));
        setFetchedData(prev => ({
          ...prev,
          subSections: {
            ...prev.subSections,
            [sectionId]: true
          }
        }));
        setLoading('subSections', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch subsections');
        setLoading('subSections', false);
        return false;
      }
    } catch {
      toast.error('Error fetching subsections');
      setLoading('subSections', false);
      return false;
    }
  };

  /**
   * Fetch article statuses if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchArticleStatus = async () => {
    if (fetchedData.articleStatus) return true;
    
    setLoading('articleStatus', true);
    try {
      const res = await getApiCallSafe(endPoints.storiesPrepare.statuses);
      if (res?.success) {
        dispatch(setNonAdminArticleStatusList(res?.data));
        setFetchedData(prev => ({ ...prev, articleStatus: true }));
        setLoading('articleStatus', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch article statuses');
        setLoading('articleStatus', false);
        return false;
      }
    } catch {
      toast.error('Error fetching article statuses');
      setLoading('articleStatus', false);
      return false;
    }
  };

  /**
   * Fetch article flags if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchArticleFlags = async () => {
    if (fetchedData.articlesFlag) return true;
    
    setLoading('articlesFlag', true);
    try {
      const res = await getApiCallSafe(endPoints.storiesPrepare.articleFlags);
      if (res?.success) {
        dispatch(setNonAdminArticleFlagsList(res?.data));
        setFetchedData(prev => ({ ...prev, articlesFlag: true }));
        setLoading('articlesFlag', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch article flags');
        setLoading('articlesFlag', false);
        return false;
      }
    } catch {
      toast.error('Error fetching article flags');
      setLoading('articlesFlag', false);
      return false;
    }
  };

  /**
   * Fetch filters if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchFilters = async () => {
    if (fetchedData.filters) return true;
    
    setLoading('filters', true);
    try {
      const res = await getApiCallSafe(endPoints.filters.getStoryFilters);
      if (res?.success) {
        dispatch(setNonAdminFilterList(res?.data));
        setFetchedData(prev => ({ ...prev, filters: true }));
        setLoading('filters', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch filters');
        setLoading('filters', false);
        return false;
      }
    } catch {
      toast.error('Error fetching filters');
      setLoading('filters', false);
      return false;
    }
  };

  /**
   * Fetch news filters if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchNewsFilters = async () => {
    if (fetchedData.newsFilters) return true;
    
    setLoading('newsFilters', true);
    try {
      const res = await getApiCallSafe(endPoints.filters.getNewsFilters);
      if (res?.success) {
        dispatch(setNonAdminNewsFilterList(res?.data));
        setFetchedData(prev => ({ ...prev, newsFilters: true }));
        setLoading('newsFilters', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch news filters');
        setLoading('newsFilters', false);
        return false;
      }
    } catch {
      toast.error('Error fetching news filters');
      setLoading('newsFilters', false);
      return false;
    }
  };

  /**
   * Fetch allowed home page list if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchAllowedHomePageList = async () => {
    if (fetchedData.allowedHomePageList) return true;
    
    setLoading('allowedHomePageList', true);
    try {
      const res = await getApiCallSafe(endPoints.user.getAllowedHomePageList);
      if (res?.success) {
        dispatch(setNonAdminAllowedHomePageList(res?.data));
        setFetchedData(prev => ({ ...prev, allowedHomePageList: true }));
        setLoading('allowedHomePageList', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch allowed home page list');
        setLoading('allowedHomePageList', false);
        return false;
      }
    } catch {
      toast.error('Error fetching allowed home page list');
      setLoading('allowedHomePageList', false);
      return false;
    }
  };

  /**
   * Fetch ad hosts if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchAdHosts = async () => {
    if (fetchedData.adHosts) return true;
    
    setLoading('adHosts', true);
    try {
      const res = await getApiCallSafe(endPoints.adHosts.getAdHosts);
      if (res?.success) {
        dispatch(setNonAdminAdHostsList(res?.data));
        setFetchedData(prev => ({ ...prev, adHosts: true }));
        setLoading('adHosts', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch ad hosts');
        setLoading('adHosts', false);
        return false;
      }
    } catch {
      toast.error('Error fetching ad hosts');
      setLoading('adHosts', false);
      return false;
    }
  };

  /**
   * Fetch allowed media statuses if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchAllowedMediaStatuses = async () => {
    if (fetchedData.allowedMediaStatuses) return true;
    
    setLoading('allowedMediaStatuses', true);
    try {
      const res = await getApiCallSafe(endPoints.media.allowedStatuses);
      if (res?.success) {
        dispatch(setNonAdminAllowedMediaStatusesList(res?.data));
        setFetchedData(prev => ({ ...prev, allowedMediaStatuses: true }));
        setLoading('allowedMediaStatuses', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch allowed media statuses');
        setLoading('allowedMediaStatuses', false);
        return false;
      }
    } catch {
      toast.error('Error fetching allowed media statuses');
      setLoading('allowedMediaStatuses', false);
      return false;
    }
  };

  /**
   * Fetch page statuses if not already fetched
   * @returns {Promise<boolean>} success state
   */
  const fetchPageStatuses = async () => {
    if (fetchedData.pageStatuses) return true;
    
    setLoading('pageStatuses', true);
    try {
      const res = await getApiCallSafe(endPoints.pageStatuses.getPageStatuses);
      if (res?.success) {
        dispatch(setNonAdminPageStatusesList(res?.data));
        setFetchedData(prev => ({ ...prev, pageStatuses: true }));
        setLoading('pageStatuses', false);
        return true;
      } else {
        toast.error(res?.message || 'Failed to fetch page statuses');
        setLoading('pageStatuses', false);
        return false;
      }
    } catch {
      toast.error('Error fetching page statuses');
      setLoading('pageStatuses', false);
      return false;
    }
  };

  /**
   * Fetch profile data
   * @param {Function} mapValues - Function to map API response to form values
   * @param {Object} formik - Formik instance
   * @returns {Promise<boolean>} success state
   */
  /**
   * Cache for profile data to prevent repeated fetches
   */
  const [cachedProfileData, setCachedProfileData] = useState(null);

  /**
   * Fetch profile data - with caching to improve performance
   * @param {Function} mapValues - Function to map API response to form values
   * @param {Object} formik - Formik instance
   * @returns {Promise<boolean>} success state
   */
  const fetchProfileData = async (mapValues, formik, requiredData) => {
    setLoading('profile', true);
    
    try {
      // Use cached data if available to speed up load times
      if (cachedProfileData) {
        console.log('Using cached profile data');
        if (mapValues && formik && requiredData) {
          // Use setTimeout to ensure UI renders before heavy operations
          setTimeout(() => {
            mapValues(formik, cachedProfileData, ...requiredData);
            setLoading('profile', false);
          }, 0);
        } else {
          setLoading('profile', false);
        }
        return true;
      }
      
      const res = await getApiCallSafe(endPoints.user.getMyProfile);
      if (res?.success && res?.data) {
        // Cache the profile data for future use
        setCachedProfileData(res.data);
        
        if (mapValues && formik && requiredData) {
          // Use setTimeout to ensure UI renders before heavy operations
          setTimeout(() => {
            mapValues(formik, res.data, ...requiredData);
            setLoading('profile', false);
          }, 0);
        } else {
          setLoading('profile', false);
        }
        return true;
      } else {
        toast.error('Failed to fetch profile data');
        setLoading('profile', false);
        return false;
      }
    } catch {
      toast.error('Error fetching profile data');
      setLoading('profile', false);
      return false;
    }
  };

  return {
    loadingStates,
    fetchLanguage,
    fetchChannels,
    fetchSections,
    fetchSubSections,
    fetchArticleStatus,
    fetchArticleFlags,
    fetchFilters,
    fetchNewsFilters,
    fetchAllowedHomePageList,
    fetchAdHosts,
    fetchAllowedMediaStatuses,
    fetchPageStatuses,
    fetchProfileData
  };
};

export default useProfileApi;

