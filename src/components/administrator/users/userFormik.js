import * as Yup from 'yup';
import { rgbaToHex } from '../../../utils/argbToHax';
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
  userShortcuts
} from './staticDropdowns';

// Validation schema for new user creation with comprehensive field validation
export const validationSchema = Yup.object().shape({
  user_name: Yup.string().max(50, 'User Name must be 50 characters or less')
    .required('User Name is required'),
  password: Yup.string()
    .required('Password is required')
    .matches(
      // eslint-disable-next-line no-useless-escape
      /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])(?!.*\s).{8,}$/,
      'Password must be at least 8 characters, include letters, numbers, and symbols, and contain no spaces'
    ),
  password_confirmation: Yup.string()
    .required('Password Confirmation is required')
    .oneOf([Yup.ref('password'), null], 'Passwords must match'),
  email: Yup.string().required('Email is required'),
  first_name: Yup.string().required('First Name is required'),
  last_name: Yup.string().required('Last Name is required'),
  role_id: Yup.object().required('Role is required'),
  language_id: Yup.object().required('Language is required'),
  // mobile: Yup.string().max(20, 'Mobile number must be 50 characters or less')
  //   .required('Mobile is required'),
  home_page: Yup.object().required('Home Page is required'),
});


// Validation schema for user editing (password fields are optional)
export const validationSchemaEdit = Yup.object().shape({
  user_name: Yup.string().max(50, 'User Name must be 50 characters or less')
    .required('User Name is required'),
  password: Yup.string()
    .notRequired()
    .matches(
      // eslint-disable-next-line no-useless-escape
      /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])(?!.*\s).{8,}$/,
      'Password must be at least 8 characters, include letters, numbers, and symbols, and contain no spaces'
    ),
  password_confirmation: Yup.string()
    .notRequired()
    .oneOf([Yup.ref('password'), null], 'Passwords must match'),
  // email: Yup.string().required('Email is required'),
  first_name: Yup.string().required('First Name is required'),
  last_name: Yup.string().required('Last Name is required'),
  role_id: Yup.object().required('Role is required'),
  language_id: Yup.object().required('Language is required'),
  // mobile: Yup.string().max(20, 'Mobile number must be 20 characters or less')
  //   .required('Mobile is required'),
});

// Initial form values for user creation with default settings
export const initialValues = {
  user_name: '', // done
  password: '', // done
  password_confirmation: '', // done
  email: '',// done
  first_name: '',// done
  last_name: '',// done
  role_id: '',// done
  language_id: '',// done
  mobile: '',// done
  enable_tfa: false,// done
  default_web_publication: '', // done
  // all optional now
  show_in_assign: false, // done
  create_my_basket: false,  // done
  allow_external_access: false,  // done
  publication_id: '',
  section_id: '',
  article_status_id: '',
  article_flag_id: '',
  image_status_id: '',
  page_status_id: '',
  home_page: '',
  production_view: '',
  pm_default_view: '',
  main_page_default_view: '',
  ipad_default_page: '', // check no field
  mobile_default_page: '',
  track_ads_default_view: '',
  user_default_search_criteria: '',
  ad_host_id: '',
  default_article_type_search: '', // check 
  user_shortcuts: '',
  default_article_page: '',
  pw_sort: '',
  default_page: '',
  default_filter_view: '', // check no field
  article_left_panel_display_limit: '',
  enable_alert_new_page: false,
  manage_article_page: '',
  pub_page_list: '', // CHECK
  paperless_page: '',
  // ====================
  allow_periodic_password_change: false,
  default_news_search_criteria: '',
  title_font_family: '',
  title_font_family_criteria: '', // numbers  check
  title_font_color: '#000000',
  user_free_drawing_default_color: '#000000',
  font_family: '',
  font_family_criteria: '',
  user_free_drawing_default_pen_size: '',
  user_expand_body_style: '',
  auto_refresh_rate: '', //0-60
  high_priority_news_color: '#000000',
  highlight_new_items_color: '#000000',
  preview_news_onclick: false,
  news_marquee_display: false,
  hide_preview_pane: false,
  show_recent_news_pane: false,
  article_filters: [],
  news_filters: [],
};

export const getPayload = (values, newsList = null, articleList = null) => {
  const rawData = {
    ...values,
    mobile: String(values.mobile),
    role_id: values.role_id?.value || null,
    language_id: values.language_id?.value || null,
    default_web_publication: values.default_web_publication?.value || null,
    publication_id: values.publication_id?.value || null,
    section_id: values.section_id?.value || null,
    article_status_id: values.article_status_id?.value || null,
    article_flag_id: values.article_flag_id?.value || null,
    image_status_id: values.image_status_id?.value || null,
    page_status_id: values.page_status_id?.value || null,
    home_page: values.home_page?.value || null,
    production_view: values.production_view?.value || null,
    pm_default_view: values.pm_default_view?.value || null,
    main_page_default_view: values.main_page_default_view?.value || null,
    ipad_default_page: values.ipad_default_page?.value || null,
    mobile_default_page: values.mobile_default_page?.value || null,
    track_ads_default_view: values.track_ads_default_view?.value || null,
    user_default_search_criteria: values.user_default_search_criteria?.value || null,
    ad_host_id: values.ad_host_id?.value || null,
    default_article_type_search: values.default_article_type_search?.value || null,
    user_shortcuts: values.user_shortcuts?.value || null,
    default_article_page: values.default_article_page?.value || null,
    pw_sort: values.pw_sort?.value || null,
    default_page: values.default_page?.value || null,
    default_filter_view: values.default_filter_view?.value || null,
    article_left_panel_display_limit: values.article_left_panel_display_limit || null,
    manage_article_page: values.manage_article_page?.value || null,
    pub_page_list: values.pub_page_list?.value || null,
    paperless_page: values.paperless_page?.value || null,
    default_news_search_criteria: values.default_news_search_criteria?.value || null,
    title_font_family: values.title_font_family?.value || null,
    title_font_family_criteria: values.title_font_family_criteria?.value || null,
    title_font_color: values.title_font_color ? rgbaToHex(values.title_font_color) : null,
    user_free_drawing_default_color: values.user_free_drawing_default_color
      ? rgbaToHex(values.user_free_drawing_default_color) : null,
    font_family: values.font_family?.value || null,
    font_family_criteria: values.font_family_criteria?.value || null,
    user_free_drawing_default_pen_size: values.user_free_drawing_default_pen_size?.value || null,
    user_expand_body_style: values.user_expand_body_style?.value || null,
    auto_refresh_rate: values.auto_refresh_rate || null,
    high_priority_news_color: values.high_priority_news_color
      ? rgbaToHex(values.high_priority_news_color) : null,
    highlight_new_items_color: values.highlight_new_items_color
      ? rgbaToHex(values.highlight_new_items_color) : null,
    enable_alert_new_page: values.enable_alert_new_page || false,
    articles_filters: articleList ? articleList.map((item) => item?.f_id) : null,
    news_filters: newsList ? newsList.map((item) => item?.nf_id) : null,
  };

  const payload = Object.fromEntries(
    Object.entries(rawData)
      // eslint-disable-next-line no-unused-vars
      .filter(([_, v]) => v !== null)
  );

  return payload;
}

const getValueFromNewsPersonalizedSetting = (data, key) => {
  return data?.news_personalized_setting?.find(item => item.nps_name === key)?.nps_value || '';
}

export const setFormDataOnEdit = (
  formik, // 1
  data, // 2
  language,
  roles, // 4
  channels, // 5
  sections, // 6
  articleStatus, // 7
  articleFlags, // 8
  imageStatus, // 9
  pageStatus, // 10
  adHostList, // 11
  homePage, // 12
  allowedCMSChannel, // 13 need work
  adminNewsFilters, // 14
  pageEditorPermissionList, // 15
  userChannelNumber, // 16
  allowedUserFilters, // 17
  // ==================
  setActiveNewsFilterList, // 18
  setInactiveNewsFilterList, // 19
  inactiveNewsFilterList, // 20
  // ==================
  setInactiveList, // 21
  setActiveList, // 22
  inactiveList // 23
) => {
  const lan =
    language.find(item => item?.lm_main_type === data?.language.lm_main_type) || '';
  const role =
    roles.find(item => item?.RoleID === data?.role.RoleID) || ''
  const pub_id =
    channels.find(item => item?.PUB_ID === data?.USER_PUB) || '';
  const sec_id = sections.find(item => item?.SEC_ID === data?.user_default_section) || '';
  const art_id =
    articleStatus.find(item => item?.STA_ID === data?.user_default_article_status) || '';
  const art_flag_id = articleFlags.find(item => item?.af_id === data?.fk_articles_flags_id) || '';
  const img_id = imageStatus.find(item => item?.IMG_STA_ID === data?.user_default_img_status) || '';

  const page_status_id = pageStatus.find(item => item?.pagestatus_id === data?.user_default_page_status) || '';
  const home_page_id = data?.user_home_page ?
    homePage.find(item => item?.value === data?.user_home_page) : '';
  // const def_web_pub = data?.user_extra_preferences?.default_web_publication ?
  //   allowedCMSChannel.find(item => item?.PUB_ID === data?.user_extra_preferences?.default_web_publication) : ''; // hold
  const page_editor_permission =
    pageEditorPermissionList.find(item => item?.value === data?.user_pm_default_view) || ''; // check
  // const ad_host_id = adHostList.find(item => item?.adh_id === data?.adHost.adh_id) || '';
  // const channel_number = data?.user_default_page ? 
  // userChannelNumber.find(item => item === data?.user_default_page) : ''; // hold
  const allowed_User_filter = allowedUserFilters.find((item) => item.f_id === data?.user_default_filter) || '';

  if (data?.allowed_news_filters.length > 0) {
    setActiveNewsFilterList(data?.allowed_news_filters);
    const filteredList = inactiveNewsFilterList.filter(
      item => !data?.allowed_news_filters.some(removeItem => removeItem.nf_id === item.nf_id)
    );
    setInactiveNewsFilterList(filteredList);
  }

  if (data?.allowed_filters.length > 0) {
    setActiveList(data?.allowed_filters);
    const filteredList = inactiveList.filter(
      item => !data?.allowed_filters.some(removeItem => removeItem.f_id === item.f_id)
    );
    setInactiveList(filteredList);
  }
  // const pub_page_list = data?.user_extra_preferences?.default_web_page ?
  //   allowedCMSChannel.find(item => item?.PUB_ID === data?.user_extra_preferences?.default_web_page) : ''; // hold



  formik.setValues({
    // basic user fields
    user_name: data?.USERNAME || '',
    password: data?.PASSWORD || '',
    password_confirmation: data?.PASSWORD_CONFIRMATION || '',
    email: data?.user_email || '',
    first_name: data?.FIRSTNAME || '',
    last_name: data?.LASTNAME || '',
    role_id: role ? { value: role.RoleID, label: role.Name } : "",
    language_id: lan ? { value: lan.lm_id, label: lan.lm_lang_name } : '',
    publication_id: pub_id ? { value: pub_id.PUB_ID, label: pub_id.PUB_NAME } : "",
    ad_host_id: data?.adHost ? {
      value: data?.adHost.adh_id,
      label: data?.adHost.adh_name
    } : "", // done
    section_id: sec_id
      ? { value: sec_id.SEC_ID, label: sec_id.SEC_NAME } : "",
    user_shortcuts: data?.user_extra_preferences?.user_shortcuts ?
      userShortcuts.find(item => item?.value === data?.user_extra_preferences?.user_shortcuts)
      : "",
    article_status_id: art_id
      ? { value: art_id.STA_ID, label: art_id?.STA_NAME } : "",
    article_flag_id: art_flag_id
      ? { value: art_flag_id.af_id, label: art_flag_id?.af_value } : "",
    // default_page: data?.user_default_page
    //   ? { value: channel_number.value, label: String(channel_number.value) } : "", // hold
    image_status_id: img_id
      ? { value: img_id?.IMG_STA_ID, label: img_id?.IMG_STA_NAME } : "",
    page_status_id: page_status_id
      ? { value: page_status_id?.pagestatus_id, label: page_status_id?.pagestatus_name } : "",
    home_page: home_page_id
      ? { value: home_page_id?.value, label: home_page_id?.name } : "",
    // default_web_publication: def_web_pub
    //   ? { value: def_web_pub.PUB_ID, label: def_web_pub.PUB_NAME }
    //   : "",  hold 
    pm_default_view: page_editor_permission
      ? page_editor_permission : "", // done
    default_filter_view: allowed_User_filter
      ? { value: allowed_User_filter?.f_id, label: allowed_User_filter?.f_name } : "", // done
    // // primitives & toggles
    mobile: data?.user_mobile || '', // done
    show_in_assign: Boolean(data?.user_show_in_assign), // done
    create_my_basket: Boolean(data?.user_extra_preferences?.create_my_basket), // done
    allow_external_access: Boolean(data?.allow_external_access), // done
    enable_tfa: Boolean(data?.enable_tfa), // done
    allow_periodic_password_change:
      Boolean(data?.user_extra_preferences?.allow_periodic_password_change), // done
    enable_alert_new_page: Boolean(data?.enable_alert_new_page), // done
    article_left_panel_display_limit:
      data?.article_left_panel_display_limit || "", // done
    default_article_page: defaultArticlePage.find(item => item?.value === data?.user_extra_preferences?.default_article_page)
      || "", // done
    // pub_page_list: pub_page_list
    //   ? { value: pub_page_list.PUB_ID, label: pub_page_list.PUB_NAME }
    //   : "", // done hold

    paperless_page: manageArticlePage.find(item => item?.value === data?.user_extra_preferences?.paperless_page)
      || "", // done

    mobile_default_page: mobileDefaultPage.find(item => item?.value === data?.user_extra_preferences?.mobile_default_page)
      || "", // done

    // ipad_default_page: data?.user_extra_preferences?.ipad_default_page
    //   ? { value: data?.user_extra_preferences.ipad_default_page }
    //   : "", skipped at the moment

    track_ads_default_view: trackAdsDefaultView.find(item => item?.value === data?.user_extra_preferences?.track_ads_default_view)
      || "", // done

    main_page_default_view: mainPageDefaultView.find(item => item?.value === data?.user_extra_preferences?.main_page_default_view)
      || "", // done

    production_view: productionView.find(item => item?.value === data?.user_extra_preferences?.default_production_view)
      || "", // done

    user_default_search_criteria: userDefaultSearchCriteria.find(item => item?.value === data?.user_default_search_criteria)
      || "", // done

    default_article_type_search: defaultArticleTypeSearch.find(item => item?.value === data?.user_default_article_field_type_search)
      || "", // done

    pw_sort: pwSort.find(item => item?.value === data?.user_pw_sort_by) || "", // done

    manage_article_page: manageArticlePage.find(item => item?.value === data?.user_extra_preferences?.manage_article_page)
      || "", // done

    // news personalization (nested)
    default_news_search_criteria: defaultNewsSearchCriteria.find(item => item?.value === getValueFromNewsPersonalizedSetting(data, 'default_news_search_criteria'))
      || "", // done

    title_font_family: titleFontFamily.find(item => item?.value === getValueFromNewsPersonalizedSetting(data, 'title_font_family'))
      || "", // done

    title_font_family_criteria: titleFontFamilyCriteria.find(item => item?.value === getValueFromNewsPersonalizedSetting(data, 'title_font_family_criteria'))
      || "", // done

    font_family: titleFontFamily.find(item => item?.value === getValueFromNewsPersonalizedSetting(data, 'font_family'))
      || "", // done

    font_family_criteria: titleFontFamilyCriteria.find(item => item?.value === getValueFromNewsPersonalizedSetting(data, 'font_family_criteria'))
      || "", // done

    auto_refresh_rate:
      getValueFromNewsPersonalizedSetting(data, 'auto_refresh_rate') || "", // done
    user_expand_body_style: userExpandBodyStyle.find(item => item?.value === data?.user_extra_preferences.user_expand_body_style),
    user_free_drawing_default_pen_size: data?.user_free_drawing_default_pen_size ?
      { value: Number(data?.user_free_drawing_default_pen_size), label: data?.user_free_drawing_default_pen_size } : "", // done
    preview_news_onclick:
      Boolean(getValueFromNewsPersonalizedSetting(data, 'preview_news_onclick')),
    news_marquee_display:
      Boolean(getValueFromNewsPersonalizedSetting(data, 'news_marquee_display')),
    hide_preview_pane:
      Boolean(getValueFromNewsPersonalizedSetting(data, 'hide_preview_pane')),
    show_recent_news_pane:
      Boolean(getValueFromNewsPersonalizedSetting(data, 'show_recent_news_pane')),


    // color pickers (assumes you convert hex back to RGBA for your picker)
    title_font_color: getValueFromNewsPersonalizedSetting(data, 'title_font_color')
      || "#000000",
    user_free_drawing_default_color: data?.user_free_drawing_default_color
      || "#000000",
    high_priority_news_color: getValueFromNewsPersonalizedSetting(data, 'high_priority_news_color')
      || "#000000",
    highlight_new_items_color: getValueFromNewsPersonalizedSetting(data, 'highlight_new_items_color')
      || "#000000",
  });
  // Loading state is now handled by the parent component
};