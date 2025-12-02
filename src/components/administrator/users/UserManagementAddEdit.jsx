import {
  Grid,
  Typography,
  Divider,
  Card,
  Box,
  CircularProgress,
} from '@mui/material';
import { useFormik } from 'formik';
import { Book, Info, Newspaper, Settings, User } from 'lucide-react';
import { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { getRoles } from '../../../api/admin';
import { endPoints } from '../../../api/endpoints';
import {
  getApiCallSafe,
  postApiCallSafe,
  putApiCallSafe,
} from '../../../api/methods';
import { getPublications, getSection } from '../../../api/stories';
import { PATHS } from '../../../routes/routePaths';
import {
  setAdHostList,
  setAdminNewsFilterList,
  setAllowedCmsChannelList,
  setAllowedFilterList,
  setAllowedFilterUserList,
  setArticleFlagsList,
  setDropdownArticleStatusList,
  setDropdownChannelsList,
  setDropdownImageStatusList,
  setDropdownPageStatusList,
  setDropdownSectionList,
  setHomePageList,
  setLanguage,
  setPageEditorPermissionList,
  setRolesList,
} from '../../../store/actions/dropdownActions';
import Header from '../../common/Header';
import ColorPicker from '../../form/ColorPicker';
import {
  CustomActiveNonActiveList,
  CustomButton,
  CustomCheckbox,
  CustomInput,
  CustomSelect,
} from '../../ui';
import QuickNavigation from '../../ui/CustomQuickNavigation';
import {
  defaultArticlePage,
  defaultArticleTypeSearch,
  defaultNewsSearchCriteria,
  mainPageDefaultView,
  manageArticlePage,
  mobileDefaultPage,
  productionView,
  pwSort,
  titleFontFamily,
  titleFontFamilyCriteria,
  trackAdsDefaultView,
  userDefaultSearchCriteria,
  userExpandBodyStyle,
  userFreeDrawingDefaultPenSize,
  userShortcuts,
} from './staticDropdowns';
import style from './style.module.scss';
import {
  getPayload,
  initialValues,
  setFormDataOnEdit,
  validationSchema,
  validationSchemaEdit,
} from './userFormik';
import { t } from 'i18next';

const UserManagementAddEdit = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    roles = [],
    language = [],
    channels = [],
    sections = [],
    articleStatus = [],
    articleFlags = [],
    imageStatus = [],
    pageStatus = [],
    adHostList = [],
    homePage = [],
    allowedCMSChannel = [],
    adminNewsFilters = [],
    pageEditorPermissionList = [],
    userChannelNumber = [],
    allowedFilters = [],
    allowedUserFilters = [],
  } = useSelector((state) => state.dropdown.dropdownData);

  const { id } = useParams();

  const [inactiveList, setInactiveList] = useState([]);
  const [activeList, setActiveList] = useState([]);
  const [loading, setLoading] = useState(true); // Start with loading true for initial data fetch
  const [inactiveNewsFilterList, setInactiveNewsFilterList] = useState([]);
  const [activeNewsFilterList, setActiveNewsFilterList] = useState([]);
  const [userData, setUserData] = useState(null);
  const formDataInitialized = useRef(false);
  const initialDataFetched = useRef(false);
  const inactiveNewsFilterListInitialized = useRef(false);
  const inactiveListInitialized = useRef(false);

  // Move selected items back to Inactive List - memoized with useCallback
  const moveToInactive = useCallback((value) => {
    setInactiveList((prev) => [...prev, value]);
    setActiveList((prev) => prev.filter((item) => item !== value));
  }, []);

  const moveToActive = useCallback((value) => {
    setActiveList((prev) => [...prev, value]);
    setInactiveList((prev) => prev.filter((item) => item !== value));
  }, []);

  const moveToActiveNewsFilter = useCallback((value) => {
    setActiveNewsFilterList((prev) => [...prev, value]);
    setInactiveNewsFilterList((prev) => prev.filter((item) => item !== value));
  }, []);

  const moveToInactiveNewsFilter = useCallback((value) => {
    setInactiveNewsFilterList((prev) => [...prev, value]);
    setActiveNewsFilterList((prev) => prev.filter((item) => item !== value));
  }, []);

  const breadCrumbs = useMemo(
    () => [
      { label: 'Settings', to: PATHS.ADMIN_PAGE },
      { label: 'User Management ', to: PATHS.USER_MANAGEMENT },
      { label: id ? 'Edit User' : 'Add User' },
    ],
    [id]
  );

  const formik = useFormik({
    initialValues: initialValues,
    enableReinitialize: false,
    validationSchema: id ? validationSchemaEdit : validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        setSubmitting(true);
        const payload = getPayload(values, activeNewsFilterList, activeList);
        const res = await (id
          ? putApiCallSafe(endPoints.admin.updateUser, { ...payload, id: id })
          : postApiCallSafe(endPoints.admin.addNewUser, payload));
        console.log({ res });
        if (res?.success) {
          if (id) toast.success('User updated successfully!');
          else toast.success('User added successfully!');
          formik.resetForm();
          setSubmitting(false);
          navigate(PATHS.USER_MANAGEMENT);
        } else {
          toast.error(res?.message || 'Something went wrong');
        }
        setSubmitting(false);
      } catch (error) {
        toast.error(error.message);
      }
    },
  });

  const navItems = useMemo(
    () => [
      { icon: Info, title: 'General Information', href: '#generalInfo' },
      { icon: User, title: 'User Setting', href: '#userSetting' },
      {
        icon: Settings,
        title: 'Personalized Settings',
        href: '#personalizedSettings',
      },
      {
        icon: Book,
        title: 'Allowed Stories Filters',
        href: '#allowedStoriesFilters',
      },
      {
        icon: Newspaper,
        title: 'Allowed News Filters',
        href: '#allowedNewsFilters',
      },
    ],
    []
  );

  const fetchRolesList = useCallback(async () => {
    try {
      const res = await getRoles();
      if (res.success) {
        dispatch(setRolesList(res.data));
      }
    } catch (error) {
      toast.error('something went wrong while fetching roles', error);
    }
  }, [dispatch]);

  const fetchChannels = useCallback(async () => {
    try {
      const res = await getPublications();
      if (res.success) {
        dispatch(setDropdownChannelsList(res.data));
      }
    } catch (error) {
      toast.error('something went wrong while fetching channel', error);
    }
  }, [dispatch]);

  const fetchSections = useCallback(async () => {
    try {
      const res = await getSection();
      if (res.success) {
        dispatch(setDropdownSectionList(res.data));
      }
    } catch (error) {
      toast.error('something went wrong while fetching section', error);
    }
  }, [dispatch]);

  // const fetchSectionList = async (id) => {
  //   try {
  //     const res = await getApiCallSafe(
  //       endPoints.admin.getAuthorSectionByChannelID,
  //       { channel_ids: [id] }
  //     );
  //     setSectionIds(res?.data);
  //   } catch (error) {
  //     console.log('something went wrong', error);
  //   }
  // };

  const fetchLanguage = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.stories.getLanguages);
    if (res?.success) {
      dispatch(setLanguage(res?.data));
    } else {
      toast.error('Something went wrong while fetching language');
    }
  }, [dispatch]);

  const fetchArticleStatus = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.getArticleStatus);
    if (res.success) dispatch(setDropdownArticleStatusList(res.data));
    else toast.error('Something went wrong while fetching article status');
  }, [dispatch]);

  const fetchArticleFlags = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.getStoryFlags);
    if (res.success) dispatch(setArticleFlagsList(res.data));
    else toast.error('Something went wrong while fetching article flags');
  }, [dispatch]);

  const fetchImageStatus = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.getImageStatusList);
    if (res.success) dispatch(setDropdownImageStatusList(res.data));
    else toast.error('Something went wrong while fetching image status');
  }, [dispatch]);

  const fetchPageStatus = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.pageStatus);
    if (res?.success) {
      dispatch(setDropdownPageStatusList(res?.data));
    } else {
      toast.error('Something went wrong while fetching page status');
    }
  }, [dispatch]);

  const fetchHomePageList = useCallback(async () => {
    const res = await getApiCallSafe(
      endPoints.admin.getHomePage
      // { id: id }
    );
    if (res?.success) {
      dispatch(setHomePageList(res?.data));
    } else {
      toast.error('Something went wrong while fetching home page');
    }
  }, [dispatch]);

  const fetchPageEditorPermissionList = useCallback(async () => {
    const res = await getApiCallSafe(
      endPoints.admin.getPageEditorPermissionList
    );
    if (res?.success) {
      dispatch(setPageEditorPermissionList(res?.data));
    } else {
      toast.error('Something went wrong while fetching home page');
    }
  }, [dispatch]);

  const fetchAdHostList = useCallback(async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getAdHostsList);
      if (res?.success) {
        dispatch(setAdHostList(res?.data));
      } else {
        toast.error('Something went wrong while fetching home page');
      }
    } catch (error) {
      toast.error(error.message);
    }
  }, [dispatch]);

  const fetchAllowedCMSChannel = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.allowedCmsChannel);
    if (res?.success) {
      dispatch(setAllowedCmsChannelList(res?.data));
    } else {
      toast.error('Something went wrong while fetching home page');
    }
  }, [dispatch]);

  const fetchAllowedUserFilters = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.allowedFilters, {
      user_id: id,
    });
    if (res?.success) {
      dispatch(setAllowedFilterUserList(res?.data));
    } else {
      toast.error('Something went wrong while fetching home page');
    }
  }, [dispatch, id]);

  const fetchUserChannelNumber = useCallback(async () => {
    // const res = await getApiCallSafe(endPoints.admin.channelNumberOfPages,
    //   { channel_id: id }
    // );
    // if (res?.success) {
    //   dispatch(setUserChannelNumberList(res?.data));
    // } else {
    //   toast.error('Something went wrong while fetching home page');
    // }
  }, []);

  const fetchDataById = useCallback(async () => {
    const response = await getApiCallSafe(endPoints.admin.showUserById, {
      id: id,
    });
    if (response?.success) {
      // setLoading(true);
      setUserData(response?.data);
      // setLoading(false);
    }
  }, [id]);

  const fetchAllowedActiveList = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.getFilterList, {
      access_type: 'PUBLIC',
    });
    if (res?.success) {
      dispatch(setAllowedFilterList(res?.data));
    } else {
      toast.error(
        'Something went wrong while fetching allowed stories filters'
      );
    }
  }, [dispatch]);

  const fetchAdminNewsFilters = useCallback(async () => {
    const res = await getApiCallSafe(endPoints.admin.getAdminNewsFilters, {
      access_type: 'PUBLIC',
    });
    if (res?.success) {
      dispatch(setAdminNewsFilterList(res?.data));
    } else {
      toast.error('Something went wrong while fetching allowed news filters');
    }
  }, [dispatch]);

  const listsReady =
    channels.length > 0 &&
    // sections.length > 0 &&
    roles.length > 0 &&
    language.length > 0 &&
    articleStatus.length > 0 &&
    articleFlags.length > 0 &&
    imageStatus.length > 0 &&
    pageStatus.length > 0 &&
    homePage.length > 0 &&
    pageEditorPermissionList.length > 0 &&
    adHostList.length > 0 &&
    // allowedCMSChannel.length > 0 &&
    allowedFilters.length > 0;
  //  &&
  // userChannelNumber.length > 0

  // Set loading to false when all required data is loaded
  useEffect(() => {
    if (listsReady) {
      if (id) {
        // For edit mode, wait for userData as well
        if (userData) {
          setLoading(false);
        }
      } else {
        // For add mode, just wait for lists
        setLoading(false);
      }
    }
  }, [listsReady, id, userData]);

  // useEffect(() => {
  //   if (formik.values.publication_id !== '') {
  //     const id = formik.values?.publication_id?.value;
  //     fetchSectionList(id);
  //   }
  // }, [formik.values.publication_id]);

  // Initialize form data only once when all data is ready
  useEffect(() => {
    console.log('Form data initialization effect triggered');
    const listsReady =
      channels.length > 0 &&
      sections.length > 0 &&
      roles.length > 0 &&
      language.length > 0 &&
      articleStatus.length > 0 &&
      articleFlags.length > 0 &&
      imageStatus.length > 0 &&
      pageStatus.length > 0 &&
      homePage.length > 0 &&
      pageEditorPermissionList.length > 0 &&
      adHostList.length > 0 &&
      allowedFilters.length > 0;

    // Only run this once when we have userData and all lists are ready
    if (id && userData && listsReady && !formDataInitialized.current) {
      console.log('Initializing form data for edit mode');
      formDataInitialized.current = true;
      setFormDataOnEdit(
        formik, // 1
        userData, // 2
        language, // 3
        roles, // 4
        channels, // 5
        sections, // 6
        articleStatus, // 7
        articleFlags, // 8
        imageStatus, // 9
        pageStatus, // 10
        adHostList, // 11 need work
        homePage, // 12
        [], // allowedCMSChannel, // 13 need work
        adminNewsFilters, // 14
        pageEditorPermissionList, // 15
        [], //userChannelNumber, // 16
        allowedUserFilters, // 17
        // allowedFilters, // list at the end
        setActiveNewsFilterList, // 18
        setInactiveNewsFilterList, // 19
        inactiveNewsFilterList, // 20
        setInactiveList, // 21
        setActiveList, // 22
        inactiveList // 23
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    id,
    userData,
    // Only depend on the lengths to know when data is loaded
    channels.length,
    sections.length,
    roles.length,
    language.length,
    articleStatus.length,
    articleFlags.length,
    imageStatus.length,
    pageStatus.length,
    adHostList.length,
    homePage.length,
    pageEditorPermissionList.length,
    allowedFilters.length,
  ]);

  // Fetch initial data only once on mount
  useEffect(() => {
    console.log('Initial data fetch effect triggered');
    if (initialDataFetched.current) {
      console.log('Skipping - already fetched');
      return;
    }

    console.log('Fetching initial data');
    initialDataFetched.current = true;

    if (channels.length === 0) fetchChannels();
    if (sections.length === 0) fetchSections();
    if (roles.length === 0) fetchRolesList();
    if (language?.length === 0) fetchLanguage();
    if (articleStatus.length === 0) fetchArticleStatus();
    if (articleFlags.length === 0) fetchArticleFlags();
    if (imageStatus.length === 0) fetchImageStatus();
    if (pageStatus.length === 0) fetchPageStatus();
    if (homePage.length === 0) fetchHomePageList();
    if (pageEditorPermissionList.length === 0) fetchPageEditorPermissionList();
    if (adHostList.length === 0) fetchAdHostList();
    if (allowedCMSChannel.length === 0) fetchAllowedCMSChannel();
    if (allowedUserFilters.length === 0 && id) fetchAllowedUserFilters();
    if (userChannelNumber.length === 0 && id) fetchUserChannelNumber();
    if (allowedFilters.length === 0) fetchAllowedActiveList();
    if (adminNewsFilters.length === 0) fetchAdminNewsFilters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (id) {
      fetchDataById();
    }
  }, [id, fetchDataById]);

  // Initialize inactive lists when data is available (only once per load)
  useEffect(() => {
    console.log('News filter list effect triggered', {
      initialized: inactiveNewsFilterListInitialized.current,
      adminNewsFiltersLength: adminNewsFilters.length,
      inactiveLength: inactiveNewsFilterList.length,
      activeLength: activeNewsFilterList.length,
    });
    if (
      !inactiveNewsFilterListInitialized.current &&
      adminNewsFilters.length > 0 &&
      inactiveNewsFilterList.length === 0 &&
      activeNewsFilterList.length === 0
    ) {
      console.log('Setting inactive news filter list');
      inactiveNewsFilterListInitialized.current = true;
      setInactiveNewsFilterList(adminNewsFilters);
    }
  }, [
    adminNewsFilters,
    inactiveNewsFilterList.length,
    activeNewsFilterList.length,
  ]);

  useEffect(() => {
    console.log('Stories filter list effect triggered', {
      initialized: inactiveListInitialized.current,
      allowedFiltersLength: allowedFilters.length,
      inactiveLength: inactiveList.length,
      activeLength: activeList.length,
    });
    if (
      !inactiveListInitialized.current &&
      allowedFilters.length > 0 &&
      inactiveList.length === 0 &&
      activeList.length === 0
    ) {
      console.log('Setting inactive stories filter list');
      inactiveListInitialized.current = true;
      setInactiveList(allowedFilters);
    }
  }, [allowedFilters, inactiveList.length, activeList.length]);

  // Memoize dropdown options to prevent recreation on every render
  const rolesOptions = useMemo(
    () =>
      roles?.map((role) => ({ value: role.RoleID, label: role.Name })) || [],
    [roles]
  );

  const languageOptions = useMemo(
    () =>
      language?.map((item) => ({
        value: item.lm_id,
        label: item.lm_lang_name,
      })) || [],
    [language]
  );

  const channelsOptions = useMemo(
    () =>
      channels?.map((channel) => ({
        value: channel.PUB_ID,
        label: channel.PUB_NAME,
      })) || [],
    [channels]
  );

  const sectionsOptions = useMemo(
    () =>
      sections?.map((section) => ({
        value: section?.SEC_ID,
        label: section?.SEC_NAME,
      })) || [],
    [sections]
  );

  const articleStatusOptions = useMemo(
    () =>
      articleStatus?.map((article) => ({
        value: article.STA_ID,
        label: article.STA_NAME,
      })) || [],
    [articleStatus]
  );

  const articleFlagsOptions = useMemo(
    () =>
      articleFlags?.map((flag) => ({
        value: flag.af_id,
        label: flag.af_value,
      })) || [],
    [articleFlags]
  );

  const imageStatusOptions = useMemo(
    () =>
      imageStatus?.map((item) => ({
        value: item.IMG_STA_ID,
        label: item.IMG_STA_NAME,
      })) || [],
    [imageStatus]
  );

  const pageStatusOptions = useMemo(
    () =>
      pageStatus?.map((item) => ({
        value: item.pagestatus_id,
        label: item.pagestatus_name,
      })) || [],
    [pageStatus]
  );

  const homePageOptions = useMemo(
    () =>
      homePage.map((page) => ({ value: page.value, label: page.name })) || [],
    [homePage]
  );

  const adHostListOptions = useMemo(
    () =>
      adHostList?.map((host) => ({
        value: host.adh_id,
        label: host.adh_name,
      })) || [],
    [adHostList]
  );

  const allowedCMSChannelOptions = useMemo(
    () =>
      allowedCMSChannel?.map((cms) => ({
        value: cms.PUB_ID,
        label: cms.PUB_NAME,
      })) || [],
    [allowedCMSChannel]
  );

  const allowedUserFiltersOptions = useMemo(
    () =>
      allowedUserFilters?.map((filter) => ({
        value: filter.f_id,
        label: filter.f_name,
      })) || [],
    [allowedUserFilters]
  );

  const userChannelNumberOptions = useMemo(
    () =>
      userChannelNumber.map((number) => ({
        value: number,
        label: String(number),
      })) || [],
    [userChannelNumber]
  );

  console.log(
    'Component render - activeList length:',
    activeList.length,
    'inactiveList length:',
    inactiveList.length
  );

  return (
    <>
      {loading ? (
        <div
          className="loader-container"
          style={{ textAlign: 'center', padding: '20px' }}
        >
          <CircularProgress />
        </div>
      ) : (
        <form onSubmit={formik.handleSubmit}>
          <Header
            title={`${id ? 'Edit User' : 'Add New User'}`}
            breadcrumbs={breadCrumbs}
          >
            <Box sx={{ display: 'flex', gap: 2 }}>
              <CustomButton
                variant="outlined"
                onClick={() => {
                  formik.resetForm();
                  navigate('/user_management');
                }}
              >
                Discard Changes
              </CustomButton>
              <CustomButton
                color="primary"
                type="submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? 'Saving...' : 'Save'}
              </CustomButton>
            </Box>
          </Header>
          <Grid container spacing={8}>
            <Grid item xs={4}>
              <QuickNavigation title="Quick Navigation" items={navItems} />
            </Grid>
            <Grid item xs={8}>
              <Box
                sx={{ position: 'relative', maxHeight: 'calc(100vh - 120px)', overflowY: 'auto' }}
              >
                <Box sx={{ overflowY: 'auto' }}>
                  <Card
                    sx={{
                      background: 'white',
                      padding: '12px 20px',
                      marginBottom: '16px',
                    }}
                    id="generalInfo"
                  >
                    <Typography
                      variant="h6"
                      className="sectionTitle"
                      sx={{ marginBottom: '8px' }}
                    >
                      General Information
                    </Typography>
                    <Divider sx={{ margin: '12px 0px' }} />
                    <Grid container spacing={8}>
                      <Grid item xs={6}>
                        <CustomInput
                          label="User Name"
                          id="user_name"
                          name="user_name"
                          autoComplete="off"
                          required={true}
                          value={formik.values.user_name}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.user_name &&
                            Boolean(formik.errors.user_name)
                          }
                          helperText={
                            formik.touched.user_name && formik.errors.user_name
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomInput
                          label="Password"
                          id="password"
                          name="password"
                          autoComplete="off"
                          type={'password'}
                          required={!id}
                          value={formik.values.password}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.password &&
                            Boolean(formik.errors.password)
                          }
                          helperText={
                            formik.touched.password && formik.errors.password
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomInput
                          label="Retype Password"
                          id="password_confirmation"
                          name="password_confirmation"
                          type={'password'}
                          required={!id}
                          value={formik.values.password_confirmation}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.password_confirmation &&
                            Boolean(formik.errors.password_confirmation)
                          }
                          helperText={
                            formik.touched.password_confirmation &&
                            formik.errors.password_confirmation
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomInput
                          label="Email"
                          id="email"
                          name="email"
                          type={'email'}
                          required={!id}
                          value={formik.values.email}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.email && Boolean(formik.errors.email)
                          }
                          helperText={
                            formik.touched.email && formik.errors.email
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomInput
                          label="First name"
                          id="first_name"
                          name="first_name"
                          type={'text'}
                          required={true}
                          value={formik.values.first_name}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.first_name &&
                            Boolean(formik.errors.first_name)
                          }
                          helperText={
                            formik.touched.first_name &&
                            formik.errors.first_name
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomInput
                          label="Last name"
                          id="last_name"
                          name="last_name"
                          type={'text'}
                          required={true}
                          value={formik.values.last_name}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.last_name &&
                            Boolean(formik.errors.last_name)
                          }
                          helperText={
                            formik.touched.last_name && formik.errors.last_name
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          isMultiple={false}
                          name="role_id"
                          label="Role"
                          required={true}
                          value={formik.values.role_id}
                          onChange={formik.handleChange}
                          options={rolesOptions}
                          minWidth={200}
                          error={
                            formik.touched.role_id && formik.errors.role_id
                          }
                          helperText={
                            formik.touched.role_id && formik.errors.role_id
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          isMultiple={false}
                          name="language_id"
                          label="Language"
                          required={true}
                          value={formik.values.language_id}
                          onChange={formik.handleChange}
                          options={languageOptions}
                          minWidth={200}
                          error={
                            formik.touched.language_id &&
                            formik.errors.language_id
                          }
                          helperText={
                            formik.touched.language_id &&
                            formik.errors.language_id
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomInput
                          label="Mobile"
                          id="mobile"
                          name="mobile"
                          type="number"
                          value={formik.values.mobile}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                        />
                      </Grid>
                      <Grid item xs={6} sx={{ mt: 7 }}>
                        <CustomCheckbox
                          label="Special User (no api ?)"
                          name="specialUser"
                          // checked={formik.values.show_in_assign}
                          // onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Show in Assign"
                          name="show_in_assign"
                          checked={formik.values.show_in_assign}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label={`Create "My basket"`}
                          name="create_my_basket"
                          checked={formik.values.create_my_basket}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Allow External Access"
                          name="allow_external_access"
                          checked={formik.values.allow_external_access}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Enable tfa"
                          name="enable_tfa"
                          checked={formik.values.enable_tfa}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                    </Grid>
                  </Card>
                  <Card
                    sx={{
                      background: 'white',
                      padding: '12px 20px',
                      marginBottom: '16px',
                    }}
                    id="userSetting"
                  >
                    <Typography
                      variant="h6"
                      className="sectionTitle"
                      sx={{ marginBottom: '8px' }}
                    >
                      User Settings
                    </Typography>
                    <Divider sx={{ margin: '12px 0px' }} />
                    <Grid container spacing={8}>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Default Channel"
                          isMultiple={false}
                          name="publication_id"
                          value={formik.values.publication_id}
                          onChange={formik.handleChange}
                          options={channelsOptions}
                          minWidth={200}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Default Section"
                          isMultiple={false}
                          name="section_id"
                          value={formik.values.section_id}
                          onChange={formik.handleChange}
                          options={sectionsOptions}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="User Default Story Status"
                          name="article_status_id"
                          isMultiple={false}
                          value={formik.values.article_status_id}
                          options={articleStatusOptions}
                          onChange={formik.handleChange}
                          minWidth={200}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Default Story Flag"
                          name="article_flag_id"
                          isMultiple={false}
                          value={formik.values.article_flag_id}
                          onChange={formik.handleChange}
                          options={articleFlagsOptions}
                          minWidth={200}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Default Img Status"
                          name="image_status_id"
                          isMultiple={false}
                          value={formik.values.image_status_id}
                          onChange={formik.handleChange}
                          options={imageStatusOptions}
                          minWidth={200}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="User Default Page Status"
                          name="page_status_id"
                          isMultiple={false}
                          value={formik.values.page_status_id}
                          onChange={formik.handleChange}
                          options={pageStatusOptions}
                          minWidth={200}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          isMultiple={false}
                          name="home_page"
                          label="Home Page"
                          required={!id}
                          value={formik.values.home_page}
                          onChange={formik.handleChange}
                          options={homePageOptions}
                          error={
                            formik.touched.home_page && formik.errors.home_page
                          }
                          helperText={
                            formik.touched.home_page && formik.errors.home_page
                          }
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          isMultiple={false}
                          name="production_view"
                          label="Default Production View"
                          value={formik.values.production_view}
                          onChange={formik.handleChange}
                          options={productionView}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="PM Default View (check edit)"
                          name="pm_default_view"
                          isMultiple={false}
                          value={formik.values.pm_default_view}
                          onChange={formik.handleChange}
                          options={pageEditorPermissionList}
                          minWidth={200}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Main Page Default View"
                          name="main_page_default_view"
                          isMultiple={false}
                          value={formik.values.main_page_default_view}
                          onChange={formik.handleChange}
                          options={mainPageDefaultView}
                          minWidth={200}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Mobile Default Page"
                          name="mobile_default_page"
                          isMultiple={false}
                          value={formik.values.mobile_default_page}
                          onChange={formik.handleChange}
                          options={mobileDefaultPage}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Track Ads Default View"
                          name="track_ads_default_view"
                          isMultiple={false}
                          value={formik.values.track_ads_default_view}
                          onChange={formik.handleChange}
                          options={trackAdsDefaultView}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="User Default Search Criteria"
                          name="user_default_search_criteria"
                          isMultiple={false}
                          value={formik.values.user_default_search_criteria}
                          onChange={formik.handleChange}
                          options={userDefaultSearchCriteria}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Active Directory Host"
                          name="ad_host_id"
                          isMultiple={false}
                          value={formik.values.ad_host_id}
                          onChange={formik.handleChange}
                          options={adHostListOptions}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Search In (check)"
                          name="default_article_type_search"
                          isMultiple={false}
                          value={formik.values.default_article_type_search}
                          onChange={formik.handleChange}
                          options={defaultArticleTypeSearch}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="User Shortcuts"
                          name="user_shortcuts"
                          isMultiple={false}
                          value={formik.values.user_shortcuts}
                          onChange={formik.handleChange}
                          options={userShortcuts}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Default Article Page"
                          name="default_article_page"
                          isMultiple={false}
                          value={formik.values.default_article_page}
                          onChange={formik.handleChange}
                          options={defaultArticlePage}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Publish Window Sort"
                          name="pw_sort"
                          isMultiple={false}
                          value={formik.values.pw_sort}
                          onChange={formik.handleChange}
                          options={pwSort}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Page (pub_page_list)"
                          name="pub_page_list"
                          isMultiple={false}
                          value={formik.values.pub_page_list}
                          onChange={formik.handleChange}
                          options={allowedCMSChannelOptions}
                        />
                      </Grid>
                      {id && (
                        <Grid item xs={6}>
                          <CustomSelect
                            label="Default Article Filter (check dropdown)"
                            name="default_filter_view"
                            isMultiple={false}
                            value={formik.values.default_filter_view}
                            onChange={formik.handleChange}
                            options={allowedUserFiltersOptions}
                          />
                        </Grid>
                      )}
                      <Grid item xs={6}>
                        <CustomInput
                          label="Story Left Panel Display Limit"
                          id="article_left_panel_display_limit"
                          name="article_left_panel_display_limit"
                          type={'number'}
                          value={formik.values.article_left_panel_display_limit}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Enable Alert New Page"
                          name="enable_alert_new_page"
                          checked={formik.values.enable_alert_new_page}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Search Inside Filter (check)"
                          name="asd"
                          // checked={}
                          // onChange={(e) => setApplyOriginalSection(e.target.checked)}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Manage Story Page"
                          name="manage_article_page"
                          isMultiple={false}
                          value={formik.values.manage_article_page}
                          onChange={formik.handleChange}
                          options={manageArticlePage}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Default Web Publication"
                          name="default_web_publication"
                          isMultiple={false}
                          value={formik.values.default_web_publication}
                          onChange={formik.handleChange}
                          options={allowedCMSChannelOptions}
                          error={
                            formik.touched.default_web_publication &&
                            formik.errors.default_web_publication
                          }
                          helperText={
                            formik.touched.default_web_publication &&
                            formik.errors.default_web_publication
                          }
                        />
                      </Grid>
                      {id && (
                        <Grid item xs={6}>
                          <CustomSelect
                            label="Default Web Page (check)"
                            name="default_page"
                            isMultiple={false}
                            value={formik.values.default_page}
                            onChange={formik.handleChange}
                            options={userChannelNumberOptions}
                          />
                        </Grid>
                      )}
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Paperless Page"
                          name="paperless_page"
                          isMultiple={false}
                          value={formik.values.paperless_page}
                          onChange={formik.handleChange}
                          options={manageArticlePage}
                        />
                      </Grid>
                      <Grid item xs={6} sx={{ mt: id ? 7 : 7 }}>
                        <CustomCheckbox
                          label="Allow Periodic Password Change"
                          name="allow_periodic_password_change"
                          checked={formik.values.allow_periodic_password_change}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                    </Grid>
                  </Card>
                  <Card
                    sx={{
                      background: 'white',
                      padding: '12px 20px',
                      marginBottom: '16px',
                    }}
                    id="personalizedSettings"
                  >
                    <Typography
                      variant="h6"
                      className="sectionTitle"
                      sx={{ marginBottom: '8px' }}
                    >
                      Personalized Settings
                    </Typography>
                    <Divider sx={{ margin: '12px 0px' }} />
                    <Grid container spacing={8}>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Default News Search Criteria"
                          isMultiple={false}
                          name="default_news_search_criteria"
                          value={formik.values.default_news_search_criteria}
                          onChange={formik.handleChange}
                          options={defaultNewsSearchCriteria}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <div className={style.flexSpaceBetween}>
                          <CustomSelect
                            label="Headline Font"
                            isMultiple={false}
                            name="title_font_family"
                            value={formik.values.title_font_family}
                            onChange={formik.handleChange}
                            options={titleFontFamily}
                            minWidth={120}
                            error={
                              formik.touched.defaultSection &&
                              formik.errors.defaultSection
                            }
                          />
                          <div className={style.marginTop28}>
                            <CustomSelect
                              isMultiple={false}
                              name="title_font_family_criteria"
                              value={formik.values.title_font_family_criteria}
                              onChange={formik.handleChange}
                              options={titleFontFamilyCriteria}
                              minWidth={40}
                              error={
                                formik.touched.defaultSection &&
                                formik.errors.defaultSection
                              }
                            />
                          </div>
                          <div className={style.marginTop25}>
                            <ColorPicker
                              name="title_font_color"
                              value={formik.values.title_font_color}
                              onChange={formik.handleChange}
                            />
                          </div>
                        </div>
                      </Grid>
                      <Grid item xs={6}>
                        <ColorPicker
                          label="Free Drawing Default Color"
                          name="user_free_drawing_default_color"
                          value={formik.values.user_free_drawing_default_color}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <div className={style.flex}>
                          <CustomSelect
                            label="Body Font"
                            isMultiple={false}
                            name="font_family"
                            value={formik.values.font_family}
                            onChange={formik.handleChange}
                            options={titleFontFamily}
                            minWidth={150}
                          />
                          <div className={style.marginTop28PaddingLeft8}>
                            <CustomSelect
                              isMultiple={false}
                              name="font_family_criteria"
                              value={formik.values.font_family_criteria}
                              onChange={formik.handleChange}
                              options={titleFontFamilyCriteria}
                              minWidth={40}
                            />
                          </div>
                        </div>
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Free Drawing Default Pen Size"
                          name="user_free_drawing_default_pen_size"
                          isMultiple={false}
                          value={
                            formik.values.user_free_drawing_default_pen_size
                          }
                          onChange={formik.handleChange}
                          options={userFreeDrawingDefaultPenSize}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomSelect
                          label="Expand Body Style"
                          name="user_expand_body_style"
                          isMultiple={false}
                          value={formik.values.user_expand_body_style}
                          onChange={formik.handleChange}
                          options={userExpandBodyStyle}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomInput
                          label="Auto-Refresh Rate"
                          name="auto_refresh_rate"
                          value={formik.values.auto_refresh_rate}
                          onChange={formik.handleChange}
                          type="number"
                          inputProps={{
                            min: 0,
                            max: 60,
                          }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <ColorPicker
                          label="High Priority News Color"
                          name="high_priority_news_color"
                          value={formik.values.high_priority_news_color}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <ColorPicker
                          label="Highlight New Items"
                          name="highlight_new_items_color"
                          value={formik.values.highlight_new_items_color}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6} sx={{ mt: id ? 0 : 6 }}>
                        <CustomCheckbox
                          label="Preview News on Click"
                          name="preview_news_onclick"
                          checked={formik.values.preview_news_onclick}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Display News Marquee"
                          name="news_marquee_display"
                          checked={formik.values.news_marquee_display}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Hide Preview Pane"
                          name="hide_preview_pane"
                          checked={formik.values.hide_preview_pane}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <CustomCheckbox
                          label="Show Recent News Pane"
                          name="show_recent_news_pane"
                          checked={formik.values.show_recent_news_pane}
                          onChange={formik.handleChange}
                        />
                      </Grid>
                    </Grid>
                  </Card>
                  <CustomActiveNonActiveList
                    mainTitle="Allowed Stories Filters"
                    inactiveFilterList={inactiveList}
                    moveToActive={moveToActive}
                    activeFilterList={activeList}
                    moveToInactive={moveToInactive}
                    keyName="f_name"
                  />
                  <CustomActiveNonActiveList
                    mainTitle="Allowed News Filters"
                    inactiveFilterList={inactiveNewsFilterList}
                    moveToActive={moveToActiveNewsFilter}
                    activeFilterList={activeNewsFilterList}
                    moveToInactive={moveToInactiveNewsFilter}
                    keyName="nf_name"
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </form>
      )}
    </>
  );
};

export default UserManagementAddEdit;
