import { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  getChannelManagerById,
  updateChannelManager,
  getMacrosList,
  getPageStatus,
  getTemplateList,
  getAmendoPresets,
  getArticleStatus,
  getStoryCategoriesList,
  getNpressPresetList,
  getEditionList,
  getDocumentSizePresetList,
  getChannelTypesList,
  getMacrosPresets,
} from '../api/admin';
import { getLanguages, getPublications, getAiStylebooksList } from '../api/stories';
import { PATHS } from '../routes/routePaths';
import {
  setChannelType,
  setDocumentSizePresetList,
  setDropdownAiStylebooksList,
  setDropdownArticleStatusList,
  setDropdownCategoriesStatusList,
  setDropdownChannelsList,
  setDropdownPageStatusList,
  setEditionList,
  setLanguage,
  setMacrosList,
  setMacrosPresetList,
  setNPressPresetList,
  setReTouchImages,
  setStoryTemplateList
} from '../store/actions/dropdownActions';

const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/jpg'];
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

export const useEditChannelManager = (channelId, errorHandler = null) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // State management
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [platforms, setPlatforms] = useState({
    cms: false,
    fb: false,
    twitter: false,
    sms: false,
    web: false,
    print: false,
  });
  const [inactiveList, setInactiveList] = useState([]);
  const [activeList, setActiveList] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [imageFilesWater, setImageFilesWater] = useState([]);
  const [uploading, setUploading] = useState(false);

  // Fetch channel manager data
  const fetchChannelManagerData = useCallback(async () => {
    if (!channelId) return;
    setLoading(true);
    try {
      const res = await getChannelManagerById({ id: channelId }, errorHandler);
      if (res?.success) {
        setData(res?.data);
      } else {
        toast.error('Something went wrong while fetching channel manager');
      }
    } catch (error) {
      console.error('Error fetching channel manager:', error);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channelId]);

  // Fetch dropdown data
  const fetchDropdownData = useCallback(async () => {
    try {
      const [
        channelsRes,
        channelTypesRes,
        languagesRes,
        macrosListRes,
        macrosPresetsRes,
        pageStatusRes,
        templateListRes,
        amendoPresetsRes,
        articleStatusRes,
        categoriesRes,
        npressPresetsRes,
        documentSizePresetsRes,
        aiStylebooksRes
      ] = await Promise.allSettled([
        getPublications(errorHandler),
        getChannelTypesList(errorHandler),
        getLanguages(errorHandler),
        getMacrosList(errorHandler),
        getMacrosPresets({}, errorHandler),
        getPageStatus(errorHandler),
        getTemplateList(errorHandler),
        getAmendoPresets(errorHandler),
        getArticleStatus(errorHandler),
        getStoryCategoriesList(errorHandler),
        getNpressPresetList(errorHandler),
        getDocumentSizePresetList(errorHandler),
        getAiStylebooksList(errorHandler)
      ]);


      // Handle successful responses
      if (channelsRes.status === 'fulfilled' && channelsRes.value?.success) {
        dispatch(setDropdownChannelsList(channelsRes.value?.data));
      }
      if (channelTypesRes.status === 'fulfilled' && channelTypesRes.value?.success) {
        dispatch(setChannelType(channelTypesRes.value?.data));
      }
      if (languagesRes.status === 'fulfilled' && languagesRes.value?.success) {
        dispatch(setLanguage(languagesRes.value?.data));
      }
      if (macrosListRes.status === 'fulfilled' && macrosListRes.value?.success) {
        dispatch(setMacrosList(macrosListRes.value?.data));
      }
      if (macrosPresetsRes.status === 'fulfilled' && macrosPresetsRes.value?.success) {
        dispatch(setMacrosPresetList(macrosPresetsRes.value?.data));
      }
      if (pageStatusRes.status === 'fulfilled' && pageStatusRes.value?.success) {
        dispatch(setDropdownPageStatusList(pageStatusRes.value?.data));
        setInactiveList(pageStatusRes.value?.data);
      }
      if (templateListRes.status === 'fulfilled' && templateListRes.value?.success) {
        dispatch(setStoryTemplateList(templateListRes.value?.data));
      }
      if (amendoPresetsRes.status === 'fulfilled' && amendoPresetsRes.value?.success) {
        dispatch(setReTouchImages(amendoPresetsRes.value?.data));
      }
      if (articleStatusRes.status === 'fulfilled' && articleStatusRes.value?.success) {
        dispatch(setDropdownArticleStatusList(articleStatusRes.value?.data));
      }
      if (categoriesRes.status === 'fulfilled' && categoriesRes.value?.success) {
        dispatch(setDropdownCategoriesStatusList(categoriesRes.value?.data));
      }
      if (npressPresetsRes.status === 'fulfilled' && npressPresetsRes.value?.success) {
        dispatch(setNPressPresetList(npressPresetsRes.value?.data));
      }
      if (documentSizePresetsRes.status === 'fulfilled' && documentSizePresetsRes.value?.success) {
        dispatch(setDocumentSizePresetList(documentSizePresetsRes.value?.data));
      }
      if (aiStylebooksRes.status === 'fulfilled' && aiStylebooksRes.value?.success) {
        dispatch(setDropdownAiStylebooksList(aiStylebooksRes.value?.data));
      }
    } catch (error) {
      console.error('Error fetching dropdown data:', error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch edition list
  const fetchEditionList = useCallback(async () => {
    if (!channelId) return;
    try {
      const res = await getEditionList({ id: channelId }, errorHandler);
      if (res?.success) {
        dispatch(setEditionList(res?.data));
      } else {
        toast.error('Something went wrong while fetching edition list');
      }
    } catch (error) {
      console.error('Error fetching edition list:', error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channelId, ]);

  // Update channel manager
  const updateChannelManagerData = useCallback(async (params) => {
    try {
      const res = await updateChannelManager(
        params,
        // errorHandler,
        // { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      if (res?.success) {
        toast.success("Channel manager updated successfully");
        return { success: true };
      } else {
        toast.error( res?.message || "Something went wrong while updating channel manager");
        return { success: false };
      }
    } catch (error) {
      console.error('Error updating channel manager:', error);
      return { success: false };
    }
  }, []);

  const validateFile = useCallback((file) => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      toast.error('Only JPEG, PNG, and JPG formats are allowed.');
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error('Maximum file size is 2MB.');
      return false;
    }

    return true;
  }, []);

  // Upload file
  const uploadFile = useCallback(async (file, setPreview, formik, key ) => {
    if (!validateFile(file)) {
      return { success: false };
    }

    setUploading(true);
    // const image = file[0];
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.onerror = () => toast.error('Error reading file');
    reader.readAsDataURL(file);
    
    formik.setFieldValue(key, file);
    // try {
    // const formData = new FormData();
    // formData.append('image', file);
    // formData.append('id', channelId);
    // formData.append('type', type);

    // const config = {
    //   headers: {
    //     'Content-Type': 'multipart/form-data',
    //   },
    // };

    // const res = await updateChannelManager(formData, errorHandler, config);
    // if (res?.success) {
    // toast.success("Channel manager updated successfully");
    // setImageFiles(file);
    // return { success: true };
    // } else {
    //   toast.error("Something went wrong while updating channel manager image");
    //   return { success: false };
    // }
    // } catch (error) {
    //   console.error('Error uploading file:', error);
    //   return { success: false };
    // } finally {
    setUploading(false);
    // }
  }, [validateFile]);

  // Validate file
 

  // Update platforms based on channel type
  const updatePlatforms = useCallback((channelType) => {
    if (!channelType) return;
    setPlatforms({
      cms: channelType.value === 'CMS_PUB_TYPE',
      print: channelType.value === 'PRINT_PUB_TYPE',
      sms: channelType.value === 'SMS_PUB_TYPE',
      twitter: channelType.value === 'TWITTER_PUB_TYPE',
      web: channelType.value === 'WEB_PUB_TYPE',
      fb: channelType.value === 'FB_PUB_TYPE',
    });
  }, []);

  // Move items between active and inactive lists
  const moveToActive = useCallback((value) => {
    setActiveList(prev => [...prev, value]);
    setInactiveList(prev => prev.filter(item => item.pagestatus_id !== value.pagestatus_id));
  }, []);

  const moveToInactive = useCallback((value) => {
    setInactiveList(prev => [...prev, value]);
    setActiveList(prev => prev.filter(item => item.pagestatus_id !== value.pagestatus_id));
  }, []);

  // Navigate back
  const navigateBack = useCallback(() => {
    navigate(PATHS.CHANNEL_MANAGER);
  }, [navigate]);

  // Initialize data
  useEffect(() => {
    fetchDropdownData();
  }, []);

  useEffect(() => {
    if (channelId) {
      fetchChannelManagerData();
      fetchEditionList();
    }
  }, [channelId]);

  return {
    // State
    data,
    loading,
    platforms,
    inactiveList,
    activeList,
    imageFiles,
    imageFilesWater,
    uploading,
    // Actions
    setData,
    setImageFiles,
    setImageFilesWater,
    setActiveList,
    setInactiveList,
    updatePlatforms,
    moveToActive,
    moveToInactive,
    updateChannelManagerData,
    uploadFile,
    validateFile,
    navigateBack,
    // Constants
    ALLOWED_FILE_TYPES,
    MAX_FILE_SIZE,
  };
}; 