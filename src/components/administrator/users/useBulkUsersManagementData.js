import { useEffect, useRef, useState } from 'react';
import { endPoints } from '../../../api/endpoints';
import { getApiCallSafe } from '../../../api/methods';

/**
 * Custom hook to manage all API data fetching for bulk users management
 * @param {Object} formikValues - Current form values from Formik
 * @returns {Object} - All dropdown options, loading states, and refs
 */
export const useBulkUsersManagementData = (formikValues) => {
  // State management for all dropdown options and their loading states
  const [roleOptions, setRoleOptions] = useState([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [usersOptions, setUsersOptions] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [languageOptions, setLanguageOptions] = useState([]);
  const [languageLoading, setLanguageLoading] = useState(false);
  const [channelOptions, setChannelOptions] = useState([]);
  const [channelLoading, setChannelLoading] = useState(false);
  const [sectionOptions, setSectionOptions] = useState([]);
  const [sectionLoading, setSectionLoading] = useState(false);
  const [storyStatusOptions, setStoryStatusOptions] = useState([]);
  const [storyStatusLoading, setStoryStatusLoading] = useState(false);
  const [storyFlagsOptions, setStoryFlagsOptions] = useState([]);
  const [storyFlagsLoading, setStoryFlagsLoading] = useState(false);
  const [imageStatusOptions, setImageStatusOptions] = useState([]);
  const [imageStatusLoading, setImageStatusLoading] = useState(false);
  const [pageStatusOptions, setPageStatusOptions] = useState([]);
  const [pageStatusLoading, setPageStatusLoading] = useState(false);
  const [homePageOptions, setHomePageOptions] = useState([]);
  const [homePageLoading, setHomePageLoading] = useState(false);
  const [permissionOptions, setPermissionOptions] = useState([]);
  const [permissionLoading, setPermissionLoading] = useState(false);
  const [addHostOptions, setAddHostOptions] = useState([]);
  const [addHostLoading, setAddHostLoading] = useState(false);
  const [numberOfPagesOptions, setNumberOfPagesOptions] = useState([]);
  const [numberOfPagesLoading, setNumberOfPagesLoading] = useState(false);
  const [allowedFiltersOptions, setAllowedFiltersOptions] = useState([]);
  const [allowedFiltersLoading, setAllowedFiltersLoading] = useState(false);
  const [newsFiltersOptions, setNewsFiltersOptions] = useState([]);
  const [newsFiltersLoading, setNewsFiltersLoading] = useState(false);
  const [allowedCMSChannelsOptions, setAllowedCMSChannelsOptions] = useState([]);
  const [allowedCMSChannelsLoading, setAllowedCMSChannelsLoading] = useState(false);
  const [pagesChannelOptions, setPagesChannelOptions] = useState([]);
  const [pagesChannelLoading, setPagesChannelLoading] = useState(false);
  const [notificationChannelsOptions, setNotificationChannelsOptions] = useState([]);
  const [notificationChannelsLoading, setNotificationChannelsLoading] = useState(false);
  const [contentTypeOptions, setContentTypeOptions] = useState([]);
  const [contentTypeLoading, setContentTypeLoading] = useState(false);

  const rolesLoadedRef = useRef(false);
  const channelsLoadedRef = useRef(false);
  const languagesLoadedRef = useRef(false);

  useEffect(() => {
    let isMounted = true;

    const fetchRoles = async () => {
      try {
        setRolesLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getRoles);
        const payload = response?.data;
        const roles = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setRoleOptions(
            roles.map((r) => ({
              value: r?.RoleID ?? r?.id ?? r?.role_id,
              label: r?.Name ?? r?.name ?? String(r?.RoleID ?? ''),
            }))
          );
          rolesLoadedRef.current = true;
        }
      } catch (error) {
        console.error('Error fetching roles:', error);
        if (isMounted) setRoleOptions([]);
      } finally {
        if (isMounted) setRolesLoading(false);
      }
    };

    const fetchChannels = async () => {
      try {
        setChannelLoading(true);
        const res = await getApiCallSafe(endPoints.admin.getAdminChannelsList);
        const payload = res?.data;
        const channels = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setChannelOptions(
            channels.map((c) => ({
              value: c?.PUB_ID ?? c?.id,
              label: c?.PUB_NAME ?? c?.name ?? String(c?.PUB_ID ?? ''),
            }))
          );
          channelsLoadedRef.current = true;
        }
      } catch (error) {
        console.error('Error fetching channels:', error);
        if (isMounted) setChannelOptions([]);
      } finally {
        if (isMounted) setChannelLoading(false);
      }
    };

    const fetchLanguages = async () => {
      try {
        setLanguageLoading(true);
        const res = await getApiCallSafe(endPoints.stories.getLanguages);
        const payload = res?.data;
        const langs = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setLanguageOptions(
            langs.map((l) => ({
              value: l?.lm_id,
              label: l?.lm_lang_name ?? l?.lm_main_type ?? String(l?.lm_id ?? ''),
            }))
          );
          languagesLoadedRef.current = true;
        }
      } catch (error) {
        console.error('Error fetching languages:', error);
        if (isMounted) setLanguageOptions([]);
      } finally {
        if (isMounted) setLanguageLoading(false);
      }
    };

    const fetchUsers = async () => {
      const selectedRoleId = Array.isArray(formikValues?.roles)
        ? formikValues.roles.map((role) =>
          typeof role === 'object' && role !== null && 'value' in role
            ? role.value
            : role
        )
        : [];
      if (!selectedRoleId.length) {
        if (isMounted) {
          setUsersOptions([]);
        }
        return;
      }
      try {
        setUsersLoading(true);
        const response = await getApiCallSafe(
          endPoints.admin.getUserList,
          { role_ids: selectedRoleId },
          false
        );
        const payload = response?.data;
        const user_ids = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setUsersOptions(
            user_ids.map((u) => ({
              value: u?.USERID ?? u?.id ?? u?.user_id,
              label: u?.name ?? `${u?.FIRSTNAME ?? ''} ${u?.LASTNAME ?? ''}`.trim(),
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching users:', error);
        if (isMounted) setUsersOptions([]);
      } finally {
        if (isMounted) setUsersLoading(false);
      }
    };

    const fetchSections = async () => {
      const channelId = formikValues?.publication_id?.value;
      if (!channelId) {
        if (isMounted) {
          setSectionOptions([]);
        }
        return;
      }
      try {
        setSectionLoading(true);
        const res = await getApiCallSafe(
          endPoints.admin.getAuthorSectionByChannelID,
          { channel_ids: [channelId] }
        );
        const payload = res?.data;
        const sections = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setSectionOptions(
            sections.map((s) => ({
              value: s?.SEC_ID ?? s?.id ?? s?.SECTION_ID ?? s?.section_id,
              label:
                s?.SEC_NAME ??
                s?.name ??
                s?.SECTION_NAME ??
                String(s?.SEC_ID ?? s?.id ?? ''),
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching sections:', error);
        if (isMounted) setSectionOptions([]);
      } finally {
        if (isMounted) setSectionLoading(false);
      }
    };

    const fetchStoryStatuses = async () => {
      try {
        setStoryStatusLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getArticleStatus);
        const payload = response?.data;
        const statuses = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setStoryStatusOptions(
            statuses.map((status) => ({
              value: status?.STA_ID ?? status?.id,
              label: status?.STA_NAME ?? status?.name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching story statuses:', error);
        if (isMounted) setStoryStatusOptions([]);
      } finally {
        if (isMounted) setStoryStatusLoading(false);
      }
    };

    const fetchStoryFlags = async () => {
      try {
        setStoryFlagsLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getStoryFlags);
        const payload = response?.data;
        const flags = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setStoryFlagsOptions(
            flags.map((flag) => ({
              value: flag?.af_id ?? flag?.id,
              label: flag?.af_value ?? flag?.name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching story flags:', error);
        if (isMounted) setStoryFlagsOptions([]);
      } finally {
        if (isMounted) setStoryFlagsLoading(false);
      }
    };

    const getImageStatus = async () => {
      try {
        setImageStatusLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getImageStatusList);
        const payload = response?.data;
        const statuses = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setImageStatusOptions(
            statuses.map((status) => ({
              value: status?.IMG_STA_ID ?? status?.IMG_STA_ID,
              label: status?.IMG_STA_NAME ?? status?.IMG_STA_NAME,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching image statuses:', error);
        if (isMounted) setImageStatusOptions([]);
      } finally {
        if (isMounted) setImageStatusLoading(false);
      }
    };

    const getImageStatusList = async () => {
      try {
        setPageStatusLoading(true);
        const response = await getApiCallSafe(endPoints.admin.pageStatus);
        const payload = response?.data;
        const statuses = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setPageStatusOptions(
            statuses.map((status) => ({
              value: status?.pagestatus_id ?? status?.pagestatus_id,
              label: status?.pagestatus_name ?? status?.pagestatus_name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching page statuses:', error);
        if (isMounted) setPageStatusOptions([]);
      } finally {
        if (isMounted) setPageStatusLoading(false);
      }
    };

    const getHomePageList = async () => {
      try {
        setHomePageLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getHomePage);
        const payload = response?.data;
        const homePages = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setHomePageOptions(
            homePages.map((page) => ({
              value: page?.value,
              label: page?.name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching home pages:', error);
        if (isMounted) setHomePageOptions([]);
      } finally {
        if (isMounted) setHomePageLoading(false);
      }
    };

    const getPermissionList = async () => {
      try {
        setPermissionLoading(true);
        const response = await getApiCallSafe(
          endPoints.admin.getPageEditorPermissionList
        );
        const payload = response?.data;
        const permissions = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setPermissionOptions(
            permissions.map((permission) => ({
              value: permission?.value ?? permission?.value,
              label: permission?.label ?? permission?.label,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching permissions:', error);
        if (isMounted) setPermissionOptions([]);
      } finally {
        if (isMounted) setPermissionLoading(false);
      }
    };

    const getAddHostList = async () => {
      try {
        setAddHostLoading(true);
        const response = await getApiCallSafe(endPoints.adHosts.getAdHosts);
        const payload = response?.data;
        const hosts = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setAddHostOptions(
            hosts.map((host) => ({
              value: host?.adh_id ?? host?.adh_id,
              label: host?.adh_name ?? host?.adh_name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching add hosts:', error);
        if (isMounted) setAddHostOptions([]);
      } finally {
        if (isMounted) setAddHostLoading(false);
      }
    };

    const getNumberOfPagesList = async () => {
      try {
        setNumberOfPagesLoading(true);
        const response = await getApiCallSafe(
          endPoints.admin.channelNumberOfPages,
          { channel_id: formikValues?.publication_id?.value }
        );
        const payload = response?.data;
        const pages = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setNumberOfPagesOptions(
            pages.map((page) => ({
              value: page,
              label: page,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching number of pages:', error);
        if (isMounted) setNumberOfPagesOptions([]);
      } finally {
        if (isMounted) setNumberOfPagesLoading(false);
      }
    };

    const getAllowedFiltersList = async () => {
      try {
        setAllowedFiltersLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getFilterList, {
          access_type: 'PUBLIC',
        });
        const payload = response?.data;
        const filters = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setAllowedFiltersOptions(
            filters.map((filter) => ({
              value: filter?.f_id ?? filter?.f_id,
              label: filter?.f_name ?? filter?.f_name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching allowed filters:', error);
        if (isMounted) setAllowedFiltersOptions([]);
      } finally {
        if (isMounted) setAllowedFiltersLoading(false);
      }
    };

    const getNewsFiltersList = async () => {
      try {
        setNewsFiltersLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getAdminNewsFilters);
        const payload = response?.data;
        const filters = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setNewsFiltersOptions(
            filters.map((filter) => ({
              value: filter?.id ?? filter?.id,
              label: filter?.title ?? filter?.title,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching news filters:', error);
        if (isMounted) setNewsFiltersOptions([]);
      } finally {
        if (isMounted) setNewsFiltersLoading(false);
      }
    };

    const getAllowedCMSChannelsList = async () => {
      try {
        setAllowedCMSChannelsLoading(true);
        const response = await getApiCallSafe(endPoints.admin.allowedCmsChannel, {
          pub_id: formikValues?.publication_id?.value,
        });
        const payload = response?.data;
        const channels = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setAllowedCMSChannelsOptions(
            channels.map((channel) => ({
              value: channel?.PUB_ID ?? channel?.PUB_ID,
              label: channel?.PUB_NAME ?? channel?.PUB_NAME,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching allowed CMS channels:', error);
        if (isMounted) setAllowedCMSChannelsOptions([]);
      } finally {
        if (isMounted) setAllowedCMSChannelsLoading(false);
      }
    };

    const getPagesChannel = async () => {
      try {
        setPagesChannelLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getAdminChannelsList);
        const payload = response?.data;
        const channels = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setPagesChannelOptions(
            channels.map((channel) => ({
              value: channel?.PUB_ID ?? channel?.PUB_ID,
              label: channel?.PUB_NAME ?? channel?.PUB_NAME,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching pages channels:', error);
        if (isMounted) setPagesChannelOptions([]);
      } finally {
        if (isMounted) setPagesChannelLoading(false);
      }
    };

    const getContentTypeList = async () => {
      try {
        setContentTypeLoading(true);
        const response = await getApiCallSafe(endPoints.admin.getContentTypesList);
        const payload = response?.data;
        const contentTypes = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setContentTypeOptions(
            contentTypes.map((type) => ({
              value: type?.ct_id ?? type?.ct_id,
              label: type?.ct_name ?? type?.ct_name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching content types:', error);
        if (isMounted) setContentTypeOptions([]);
      } finally {
        if (isMounted) setContentTypeLoading(false);
      }
    };

    const getNotificationChannels = async () => {
      try {
        setNotificationChannelsLoading(true);
        const response = await getApiCallSafe(
          endPoints.admin.notificationsChannels
        );
        const payload = response?.data;
        const channels = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload)
            ? payload
            : [];
        if (isMounted) {
          setNotificationChannelsOptions(
            channels.map((channel) => ({
              value: channel?.cn_id ?? channel?.cn_id,
              label: channel?.cn_name ?? channel?.cn_name,
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching notification channels:', error);
        if (isMounted) setNotificationChannelsOptions([]);
      } finally {
        if (isMounted) setNotificationChannelsLoading(false);
      }
    };

    // One-time fetches on mount
    if (!rolesLoadedRef.current) fetchRoles();
    if (!channelsLoadedRef.current) fetchChannels();
    fetchStoryStatuses();
    fetchStoryFlags();
    getImageStatus();
    getImageStatusList();
    getPermissionList();
    getAddHostList();
    getNewsFiltersList();
    getAllowedCMSChannelsList();
    getPagesChannel();
    getContentTypeList();
    getNotificationChannels();
    if (formikValues?.publication_id?.value) getNumberOfPagesList();
    getAllowedFiltersList();

    // Conditional fetches
    if (formikValues?.languageEnabled && !languagesLoadedRef.current) {
      fetchLanguages();
    }

    fetchUsers();
    fetchSections();
    getHomePageList();

    return () => {
      isMounted = false;
    };
  }, [
    formikValues?.roles,
    formikValues?.languageEnabled,
    formikValues?.publication_id?.value,
    formikValues?.user_ids?.value,
  ]);

  return {
    roleOptions,
    rolesLoading,
    usersOptions,
    usersLoading,
    languageOptions,
    languageLoading,
    channelOptions,
    channelLoading,
    sectionOptions,
    sectionLoading,
    storyStatusOptions,
    storyStatusLoading,
    storyFlagsOptions,
    storyFlagsLoading,
    imageStatusOptions,
    imageStatusLoading,
    pageStatusOptions,
    pageStatusLoading,
    homePageOptions,
    homePageLoading,
    permissionOptions,
    permissionLoading,
    addHostOptions,
    addHostLoading,
    numberOfPagesOptions,
    numberOfPagesLoading,
    allowedFiltersOptions,
    allowedFiltersLoading,
    newsFiltersOptions,
    newsFiltersLoading,
    allowedCMSChannelsOptions,
    allowedCMSChannelsLoading,
    pagesChannelOptions,
    pagesChannelLoading,
    notificationChannelsOptions,
    notificationChannelsLoading,
    contentTypeOptions,
    contentTypeLoading,
  };
};

