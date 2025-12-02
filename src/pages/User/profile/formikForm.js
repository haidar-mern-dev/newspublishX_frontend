import * as Yup from "yup";
import {
  paperless_page,
  default_production_view,
  default_search_criteria,
  default_article_field_type_search,
  shortcuts,
  default_article_page,
  publish_window_sort,
  main_page_default_view,
  default_news_search_criteria,
  font_family,
  title_font_family_criteria,
  free_drawing_default_color,
  free_drawing_default_pen_size,
  expand_body_style,
  pm_default_view,
  recent_images_page_default_view
} from "./dropdowns";

export const validationSchema = Yup.object().shape({
  first_name: Yup.string().required("First Name is required"),
  last_name: Yup.string().required("Last Name is required"),
  language: Yup.object().required("Language is required"),
  // email: Yup.string().email("Invalid email").required("Email is required"),
  // phone: Yup.string().required("Mobile is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters"),
  password_confirmation: Yup.string()
    .oneOf([Yup.ref('password'), null], "Passwords must match")
    .when('password', {
      is: (password) => password && password.length > 0,
      then: (schema) => schema.required("Confirm password is required"),
    }),
  // default_page_id: Yup.object().required("Default Page is required"), // hide for now BE team
  // default_publication_id: Yup.object().required("Default Channel is required"),
  // default_section_id: Yup.object().required("Default Section is required"),
  // default_sub_section_id: Yup.object().required("Default Sub Section is required"),
  // default_article_status_id: Yup.object().required("Default Article Status is required"),
  // default_articles_flag_id: Yup.object().required("Default Story Flag is required"),
  // default_img_status_id: Yup.object().required("Default Img Status is required"),
  // default_page_status_id: Yup.object().required("Default Page Status is required"),
  // manage_article_page: Yup.object().required("Manage Story Page is required"),
  home_page: Yup.object().required("Home Page is required"),
  // default_production_view: Yup.object().required("Default Production View is required"),
  // pm_default_view: Yup.object().required("PM Default View is required"),
  // main_page_default_view: Yup.object().required("Main Page Default View is required"),
  // recent_images_page_default_view: Yup.object().required("Recent Images Page Default View is required"),
  // // ipad_default_page: Yup.object().required("iPad Default Page is required"), // no fields
  // // mobile_default_page: Yup.object().required("Mobile Default Page is required"), // no fields
  // default_filter_id: Yup.object().required("Default Article Filter is required"),
  // default_news_filter_id: Yup.object().required("Default News Filter is required"),
  // default_search_criteria: Yup.object().required("User Default Search Criteria is required"),
  // ad_host_id: Yup.object().required("Active Directory Host is required"),
  // default_article_field_type_search: Yup.object().required("Default Article Field Type Search is required"),
  // shortcuts: Yup.object().required("User Shortcuts is required"),
  // default_article_page: Yup.object().required("Default Story Page is required"),
  // publish_window_sort: Yup.object().required("Publish Window Sort is required"),
  // article_left_panel_display_limit: Yup.string().required("Story Left Panel Display Limit is required"),
  // // default_web_page_id: Yup.object().required("Default Web Page is required"), hide for now BE
  // default_web_publication_id: Yup.object().required("Default Web Publication is required"),
  // paperless_page: Yup.object().required("Paperless Page is required"),

  // // Checkbox fields: not required
  // // enable_alert_new_pages: Yup.boolean(),
  // // show_only_flagged: Yup.boolean(),
  // // search_inside_filter: Yup.boolean(),

  // auto_refresh_rate: Yup.string().required("Auto-Refresh Rate is required"),
  // default_news_search_criteria: Yup.object().required("Default News Search Criteria is required"),
  // title_font_family: Yup.object().required("Title Font Family is required"),
  // title_font_family_criteria: Yup.object().required("Title Font Size is required"),
  // title_font_color: Yup.string().required("Title Font Color is required"),
  // highlight_new_items_color: Yup.string().required("High Priority News Item Color is required"),
  // high_priority_news_color: Yup.string().required("High Priority News Color is required"),
  // free_drawing_default_color: Yup.object().required("Free Drawing Default Color is required"),
  // font_family: Yup.object().required("Body Font is required"),
  // body_font_size: Yup.object().required("Body Font Size is required"),
  // free_drawing_default_pen_size: Yup.object().required("Free Drawing Default Pen Size is required"),
  // expand_body_style: Yup.object().required("Expand Body Style is required"),
  // // hide_preview_pane: Yup.boolean(),
  // // show_recent_news_pane: Yup.boolean(),
  // // news_marquee_display: Yup.boolean(),
  // // preview_news_onclick: Yup.boolean(),
});

export const initialValues = {
  first_name: '',
  last_name: '',
  user_name: '',
  language: '',
  email: '',
  phone: '',
  password: '',
  password_confirmation: '',
  // default_page_id: '',
  default_publication_id: '',
  default_section_id: '',
  default_sub_section_id: '',
  default_article_status_id: '',
  default_articles_flag_id: '',
  default_img_status_id: '',
  default_page_status_id: '',
  manage_article_page: '',
  home_page: '',
  default_production_view: '',
  pm_default_view: '',
  main_page_default_view: '',
  recent_images_page_default_view: '',
  // ipad_default_page: '', // check no field
  // mobile_default_page: '', // check no field
  default_filter_id: '',
  default_news_filter_id: '',
  default_search_criteria: '',
  ad_host_id: '',
  default_article_field_type_search: '',
  shortcuts: '', // 
  default_article_page: '', // 
  publish_window_sort: '', //
  article_left_panel_display_limit: '', //
  // default_web_page_id: '', // hide it for now BE team
  default_web_publication_id: '', //
  paperless_page: '', //
  enable_alert_new_pages: false, //
  show_only_flagged: false, // 
  search_inside_filter: false, //


  // news_personalized_setting
  auto_refresh_rate: '', //
  default_news_search_criteria: '', //
  title_font_family: '', //
  title_font_family_criteria: '', // check
  title_font_color: '', //
  highlight_new_items_color: '', //
  high_priority_news_color: '', //
  free_drawing_default_color: '',
  font_family: '', //
  body_font_size: '', //
  free_drawing_default_pen_size: '', //
  expand_body_style: '', //
  hide_preview_pane: false, //
  show_recent_news_pane: false, //
  news_marquee_display: false, //
  preview_news_onclick: false, //
  adh_id: '', // check edit
};

/**
 * Optimized function to map API data to form values
 */
export const MapValues = (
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
) => {
  
  // Create lookup maps for faster searching instead of using .find() repeatedly
  const languageMap = new Map(language?.map(item => [item.lm_id, item]));
  const homePageMap = new Map(allowedHomePageList?.map(item => [item.value, item]));
  const adHostsMap = new Map(adHosts?.map(item => [item.adh_id, item]));
  const mediaStatusMap = new Map(allowedMediaStatuses?.map(item => [item.IMG_STA_ID, item]));
  const pageStatusesMap = new Map(pageStatuses?.map(item => [item.pagestatus_id, item]));
  const channelsMap = new Map(channels?.map(item => [item.PUB_ID, item]));
  const sectionsMap = new Map(sections?.map(item => [item.SEC_ID, item]));
  const articleStatusMap = new Map(articleStatus?.map(item => [item.STA_ID, item]));
  const subSectionsMap = new Map(subSections?.map(item => [item.subs_id, item]));
  
  // Process personalized settings more efficiently
  const boolFields = new Set([
    "hide_preview_pane",
    "show_recent_news_pane",
    "news_marquee_display",
    "preview_news_onclick"
  ]);
  
  const personalizedSettings = Array.isArray(data?.news_personalized_setting)
    ? data?.news_personalized_setting.reduce((acc, item) => {
      // Convert value to boolean for specific fields
      if (boolFields.has(item.nps_name)) {
        acc[item.nps_name] = item.nps_value === "1";
      } else {
        acc[item.nps_name] = item.nps_value;
      }
      return acc;
    }, {})
    : {};

  
  // Use Map lookups for faster access instead of .find()
  // Handle USER_LAN as either an id (number) or a language code (string like "en")
  let lan = '';
  if (data?.USER_LAN) {
    // Check if USER_LAN is a number (id)
    if (!isNaN(data.USER_LAN)) {
      lan = languageMap.get(Number(data.USER_LAN));
    } else {
      // USER_LAN is a string language code like "en"
      lan = language?.find(item => item.lm_main_type === data.USER_LAN );
    }
  }
  const homePage = data?.user_home_page ? homePageMap.get(data?.user_home_page) : null;
  const adHost = data?.ad_host?.adh_id ? adHostsMap.get(data?.ad_host?.adh_id) : null;
  const allowedMediaStatus = data?.default_img_status?.IMG_STA_ID ? mediaStatusMap.get(data?.default_img_status?.IMG_STA_ID) : null;
  const defaultPublication = data?.default_publication?.PUB_ID ? channelsMap.get(Number(data?.default_publication?.PUB_ID)) : null;
  const defaultSection = data?.default_section?.SEC_ID ? sectionsMap.get(data?.default_section?.SEC_ID) : null;
  const defaultArticleStatus = data?.default_article_status?.STA_ID ? articleStatusMap.get(data?.default_article_status?.STA_ID) : null;
  const defaultPageStatus = data?.default_page_status?.pagestatus_id ? pageStatusesMap.get(data?.default_page_status?.pagestatus_id) : null;
  const defaultWebPublication = data?.default_web_publication ? channelsMap.get(Number(data?.default_web_publication)) : null;
  const defaultSubSection = data?.default_sub_section?.subs_id ? subSectionsMap.get(data?.default_sub_section?.subs_id) : null;

  
  formik.setValues({
    first_name: data?.FIRSTNAME || '',
    last_name: data?.LASTNAME || '',
    user_name: data?.USERNAME || '',
    language: lan ? { value: lan.lm_id, label: lan.lm_lang_name } : '',
    email: data?.user_email || '',
    phone: data?.user_mobile || '',
    // password: '',
    // password_confirmation: '',

    // default_page_id: data?.user_default_page || '', // commented out for now

    default_publication_id: defaultPublication ?
      {
        value: defaultPublication.PUB_ID,
        label: defaultPublication.PUB_NAME
      } : '', // done
    default_section_id: defaultSection ?
      {
        value: defaultSection.SEC_ID,
        label: defaultSection.sec_name
      } : '', // done
    default_sub_section_id: defaultSubSection ?
      {
        value: defaultSubSection.subs_id,
        label: defaultSubSection.subs_name
      } : '', //  need to check

    default_article_status_id: defaultArticleStatus ?
      {
        value: defaultArticleStatus.STA_ID,
        label: defaultArticleStatus.STA_NAME
      } : '', // done
    default_articles_flag_id: data?.default_articles_flag ?
      {
        value: data?.default_articles_flag.af_id,
        label: data?.default_articles_flag.af_value
      }
      : '', // done
    default_img_status_id: allowedMediaStatus ?
      {
        value: allowedMediaStatus.IMG_STA_ID,
        label: allowedMediaStatus.IMG_STA_NAME
      } : '', // done
    default_page_status_id: defaultPageStatus ?
      {
        value: defaultPageStatus.pagestatus_id,
        label: defaultPageStatus.pagestatus_name
      } : '', // done
    manage_article_page: data?.manage_article_page ?
      paperless_page.find(item => item.value === data?.manage_article_page) : '', //
    home_page: homePage ?
      {
        value: homePage.value,
        label: homePage.name
      } : '', // done

    default_production_view: data?.default_production_view ?
      default_production_view?.find(item => item.value === data?.default_production_view) : '', // done

    pm_default_view: pm_default_view?.find(item => item.value === data?.user_pm_default_view) || '', // done
    main_page_default_view: data?.main_page_default_view ?
      main_page_default_view?.find(item => item.value === data?.main_page_default_view) : '', //

    recent_images_page_default_view: recent_images_page_default_view
      ?.find(item => item.value === data?.recent_images_page_default_view) || '', // done
    // ipad_default_page: data?.ipad_default_page || '', // no fields
    // mobile_default_page: data?.mobile_default_page || '', // no fields
    default_filter_id: data?.user_default_filter ?
      {
        value: data?.user_default_filter.f_id,
        label: data?.user_default_filter.f_name
      } : '', // done
    default_news_filter_id: data?.user_default_news_filter ?
      {
        value: data?.user_default_news_filter.id,
        label: data?.user_default_news_filter.title,
      } : '', // done
    default_search_criteria: data?.user_default_search_criteria ?
      default_search_criteria?.find(item => item.value === data?.user_default_search_criteria) : '', // done
    ad_host_id: adHost ?
      {
        value: adHost.adh_id,
        label: adHost.adh_name
      } : '', // done
    default_article_field_type_search:
      default_article_field_type_search?.find(item => item.value === data?.user_default_article_field_type_search) || '', // done
    shortcuts: data?.user_shortcuts ?
      shortcuts?.find(item => item.value === data?.user_shortcuts) : '', // done
    default_article_page: data?.default_article_page ?
      default_article_page?.find(item => item.value === data?.default_article_page) : '', // done

    publish_window_sort: data?.user_pw_sort_by ?
      publish_window_sort?.find(item => item.value === data?.user_pw_sort_by) : '', // done unable to find it

    article_left_panel_display_limit: data?.article_left_panel_display_limit || '', // done
    default_web_publication_id: defaultWebPublication ?
      {
        value: defaultWebPublication.PUB_ID,
        label: defaultWebPublication.PUB_NAME
      } : '', // done
    paperless_page: data?.paperless_page ?
      paperless_page?.find(item => item.value === data?.paperless_page) : '', // done

    enable_alert_new_pages: !!data?.enable_alert_new_page, //
    show_only_flagged: !!data?.show_only_flagged || false, //
    search_inside_filter: !!data?.search_inside_filter || false, //

    // news personalized setting
    auto_refresh_rate: personalizedSettings.auto_refresh_rate || '',
    default_news_search_criteria: default_news_search_criteria
      ?.find(item => item.value === personalizedSettings.default_news_search_criteria) || '',
    title_font_family: font_family
      ?.find(item => item.value === personalizedSettings.title_font_family) || '',
    title_font_family_criteria: title_font_family_criteria
      ?.find(item => item.value === Number(personalizedSettings.title_font_family_criteria)) || '',
    title_font_color: personalizedSettings.title_font_color || '',
    highlight_new_items_color: personalizedSettings.highlight_new_items_color || '',
    high_priority_news_color: personalizedSettings.high_priority_news_color || '',
    free_drawing_default_color: free_drawing_default_color
      ?.find(item => item.value === personalizedSettings.free_drawing_default_color) || '',
    font_family: font_family?.find(item => item.value === personalizedSettings.font_family) || '',
    body_font_size: title_font_family_criteria
      ?.find(item => item.value === Number(personalizedSettings.body_font_size)) || '',
    free_drawing_default_pen_size: free_drawing_default_pen_size
      ?.find(item => item.value === Number(personalizedSettings.free_drawing_default_pen_size)) || '',
    expand_body_style: expand_body_style?.find(item => item.value === personalizedSettings.expand_body_style) || '',
    hide_preview_pane: personalizedSettings.hide_preview_pane || false,
    show_recent_news_pane: personalizedSettings.show_recent_news_pane || false,
    news_marquee_display: personalizedSettings.news_marquee_display || false,
    preview_news_onclick: personalizedSettings.preview_news_onclick || false,
  });
}

export const transformValues = (value) => {
  const payload = {
    user_name: value.user_name,
    first_name: value.first_name,
    last_name: value.last_name,
    language: String(value.language.value),
    email: value.email,
    phone: value.phone,
    ...(value.password && { password: value.password }),
    ...(value.password_confirmation && { password_confirmation: value.password_confirmation }),
    default_publication_id: value.default_publication_id.value,
    default_section_id: value.default_section_id.value,
    default_sub_section_id: value.default_sub_section_id.value,
    default_article_status_id: value.default_article_status_id.value,
    default_articles_flag_id: value.default_articles_flag_id.value,
    default_img_status_id: value.default_img_status_id.value,
    default_page_status_id: value.default_page_status_id.value,
    manage_article_page: value.manage_article_page.value,
    home_page: value.home_page.value,
    default_production_view: value.default_production_view.value,
    pm_default_view: value.pm_default_view.value,
    main_page_default_view: value.main_page_default_view.value,
    recent_images_page_default_view: value.recent_images_page_default_view.value,
    // ipad_default_page: value.ipad_default_page.value, // commented out for now
    // mobile_default_page: value.mobile_default_page.value, // commented out for now
    default_filter_id: value.default_filter_id.value,
    default_news_filter_id: value.default_news_filter_id.value,
    default_search_criteria: value.default_search_criteria.value,
    ad_host_id: value.ad_host_id.value,
    default_article_field_type_search: value.default_article_field_type_search.value,
    shortcuts: value.shortcuts.value,
    default_article_page: value.default_article_page.value,
    publish_window_sort: value.publish_window_sort.value,
    article_left_panel_display_limit: value.article_left_panel_display_limit.value,
    default_web_publication_id: value.default_web_publication_id.value,
    paperless_page: value.paperless_page.value,
    enable_alert_new_pages: value.enable_alert_new_pages,
    show_only_flagged: value.show_only_flagged,
    search_inside_filter: value.search_inside_filter,
    adh_id: value.adh_id,
    news_personalized_settings: {
      auto_refresh_rate: value.auto_refresh_rate,
      default_news_search_criteria: value.default_news_search_criteria.value,
      title_font_family: value.title_font_family.value,
      title_font_family_criteria: value.title_font_family_criteria.value ? String(value.title_font_family_criteria.value) : '',
      title_font_color: value.title_font_color,
      highlight_new_items_color: value.highlight_new_items_color,
      high_priority_news_color: value.high_priority_news_color,
      free_drawing_default_color: value.free_drawing_default_color.value,
      font_family: value.font_family.value,
      body_font_size: value.body_font_size.value ? String(value.body_font_size.value) : '',
      free_drawing_default_pen_size: value.free_drawing_default_pen_size.value ? String(value.free_drawing_default_pen_size.value) : '',
      expand_body_style: value.expand_body_style.value,
      hide_preview_pane: value.hide_preview_pane,
      show_recent_news_pane: value.show_recent_news_pane,
      news_marquee_display: value.news_marquee_display,
      preview_news_onclick: value.preview_news_onclick,
    }
  }

  return payload;
}