import dayjs from 'dayjs';

/**
 * Parse time preserving HH:mm format
 * @param {string} time - Time string to parse
 * @returns {string} - Parsed time in HH:mm format
 */
export const parseTimePreservingHHmm = (time) => {
  if (!time) return null;


  try {
    // If already in HH:mm format, return as is
    if (/^([01]\d|2[0-3]):([0-5]\d)$/.test(time)) {
      return time;
    }


    // Parse with dayjs and format
    return dayjs.utc(time).format('HH:mm');
  } catch (error) {
    console.error('Error parsing time:', error);
    return null;
  }
};

/**
 * Check if string is in HH:mm format
 * @param {string} str - String to check
 * @returns {boolean} - True if in HH:mm format
 */
export const isHHmmFormat = (str) => {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(str);
};

/**
 * Set array formik value to boolean
 * @param {Array} array - Array to check
 * @returns {boolean} - True if array has length > 0
 */
export const setArrayFormikToBoolean = (array) => {
  return Array.isArray(array) && array.length > 0;
};

/**
 * Set edition formik value
 * @param {Array} editions - Editions array
 * @param {Array} editionList - Available edition list
 * @returns {Array} - Formatted edition options
 */
export const setEditionFormikValue = (editions, editionList) => {
  if (!Array.isArray(editions) || !Array.isArray(editionList)) return [];


  return editions.map(editionId => {
    const edition = editionList.find(item => item.PUB_ID === editionId);
    return edition ? { value: edition.PUB_ID, label: edition.PUB_NAME } : null;
  }).filter(Boolean);
};

/**
 * Set NPress preset formik value
 * @param {number} presetId - Preset ID
 * @param {Array} presetList - Available preset list
 * @returns {Object|null} - Formatted preset option
 */
export const setNPressPresetFormikValue = (presetId, presetList) => {
  if (!presetId || !Array.isArray(presetList)) return null;


  const preset = presetList.find(item => item.np_id === presetId);
  return preset ? { value: preset.np_id, label: preset.np_preset_name } : null;
};

/**
 * Set preset formik value
 * @param {number} presetId - Preset ID
 * @param {Array} presetList - Available preset list
 * @returns {Object|null} - Formatted preset option
 */
export const setPresetFormikValue = (presetId, presetList) => {
  if (!presetId || !Array.isArray(presetList)) return null;

  const preset = presetList.find(item => item.dsp_id === presetId);
  return preset ? { value: preset.dsp_id, label: preset.dsp_name } : null;
};

/**
 * Format form data for API submission
 * @param {Object} values - Formik values
 * @param {Array} activeList - Active page status list
 * @param {boolean} isPrint - Whether platform is print
 * @returns {Object} - Formatted data for API
 */
export const formatChannelManagerData = (id, values, activeList, isPrint = false) => {
  const params = {
    id: Number(id),
    // Input fields
    name: values?.name,
    type: values?.type?.value ? values?.type?.value - 1 : null,
    reference: values?.reference,
    website_url: values?.website_url,
    website_preview_url: values?.website_preview_url,
    menu_link: values?.menu_link,
    image_crop_sizes: values?.image_crop_sizes,
    initials: values?.initials,
    columns_per_page: values?.columns_per_page,
    push_notification_title: values?.push_notification_title,
    email_notification_from_name: values?.email_notification_from_name,
    email_notification_from_email: values?.email_notification_from_email,
    facebook_app_id: values?.facebook_app_id,
    facebook_access_token: values?.facebook_access_token,
    facebook_app_secret: values?.facebook_app_secret,
    facebook_page_id: values?.facebook_page_id,
    character_limit: values?.character_limit,
    twitter_consumer_key: values?.twitter_consumer_key,
    twitter_consumer_password: values?.twitter_consumer_password,
    twitter_application_token: values?.twitter_application_token,
    twitter_auth_token_secret: values?.twitter_auth_token_secret,
    sms_url: values?.sms_url,
    sms_username: values?.sms_username,
    sms_password: values?.sms_password,
    sms_coding: values?.sms_coding,
    sms_sc: values?.sms_sc,


    // Checkbox fields
    enable_fck_editor: values.enable_fck_editor ? 1 : 0,
    support_of_chinese_display: values.support_of_chinese_display ? 1 : 0,
    intermediate_page: values.intermediate_page ? 1 : 0,
    component_editor: values.component_editor ? 1 : 0,
    vod_support: values.vod_support ? 1 : 0,
    update_article_issue_date: values.update_article_issue_date ? 1 : 0,
    image_cms_data: values.image_cms_data ? 1 : 0,
    image_alt_data: values.image_alt_data ? 1 : 0,
    hide_reserved_images_default_value: values.hide_reserved_images_default_value ? 1 : 0,
    disable_page_plan: values.disable_page_plan ? 1 : 0,
    show_folding_line: values.show_folding_line ? 1 : 0,
    enable_edition: values.enable_edition ? 1 : 0,
    support_indesign_server: values.support_indesign_server ? 1 : 0,
    auto_assignment_generate: values.auto_assignment_generate ? 1 : 0,


    // Time fields
    time_from: values?.time_from
      ? isHHmmFormat(values?.time_from)
        ? values?.time_from
        : dayjs.utc(values?.time_from).format('HH:mm')
      : null,
    time_to: values?.time_to
      ? isHHmmFormat(values?.time_to)
        ? values?.time_to
        : dayjs.utc(values?.time_to).format('HH:mm')
      : null,

    // Select fields
    language: values?.language?.value || null,
    dir: values?.dir?.value || null,
    issue_on: values?.issue_on?.value || null,
    sub_type: values?.sub_type?.value || null,
    related_channels_ids: values?.related_channels_ids?.map((item) => item.value) || null,
    story_ids: values?.story_ids?.map((item) => item.value) || null,
    page_status_ids: activeList?.map((item) => item.pagestatus_id) || null,
    retouch_images: values?.retouch_images?.value || null,
    social: values?.social?.map((item) => item.value) || null,
    macros_preset_ids: values?.macros_preset_ids?.map((item) => item.value) || [],
    macros_ids: values?.macros_ids?.map((item) => item.value) || null,
    template_publication_articles: values?.template_publication_articles?.map((item) => item.value) || null,
    edition_ids: values?.edition_ids?.map((item) => item.value) || null,
    default_template_story: values?.default_template_story?.value || null,
    status: values?.status?.map((item) => item.value) || null,
    section_language: values?.section_language?.value || null,
    preset_id: values?.preset_id?.value || null,
    npressxt_presets_id: values?.npressxt_presets_id?.value || null,
    enabled_social_field: values?.enabled_social_field?.value || null,
    image: values?.image || null,
    watermark: values?.watermark || null,
  };

  // Remove time fields for non-print platforms
  if (!isPrint) {
    delete params.time_from;
    delete params.time_to;
  }

  // Remove null and empty array values
  Object.keys(params).forEach((key) => {
    const value = params[key];
    if (
      value === null ||
      (Array.isArray(value) && value.length === 0)
    ) {
      delete params[key];
    }
  });

  return params;
};





// export const formatChannelManagerData = (id, values, activeList, isPrint = false) => {
//   const formData = new FormData();

//   // Basic fields
//   formData.append('id', String(Number(id)));
//   if (values?.name) formData.append('name', values.name);
//   if (values?.type?.value != null) formData.append('type', String(values.type.value - 1));
//   if (values?.reference) formData.append('reference', values.reference);
//   if (values?.website_url) formData.append('website_url', values.website_url);
//   if (values?.website_preview_url) formData.append('website_preview_url', values.website_preview_url);
//   if (values?.menu_link) formData.append('menu_link', values.menu_link);
//   if (values?.image_crop_sizes) formData.append('image_crop_sizes', values.image_crop_sizes);
//   if (values?.initials) formData.append('initials', values.initials);
//   if (values?.columns_per_page != null) formData.append('columns_per_page', String(values.columns_per_page));
//   if (values?.push_notification_title) formData.append('push_notification_title', values.push_notification_title);
//   if (values?.email_notification_from_name) formData.append('email_notification_from_name', values.email_notification_from_name);
//   if (values?.email_notification_from_email) formData.append('email_notification_from_email', values.email_notification_from_email);
//   if (values?.facebook_app_id) formData.append('facebook_app_id', values.facebook_app_id);
//   if (values?.facebook_access_token) formData.append('facebook_access_token', values.facebook_access_token);
//   if (values?.facebook_app_secret) formData.append('facebook_app_secret', values.facebook_app_secret);
//   if (values?.facebook_page_id) formData.append('facebook_page_id', values.facebook_page_id);
//   if (values?.character_limit != null) formData.append('character_limit', String(values.character_limit));
//   if (values?.twitter_consumer_key) formData.append('twitter_consumer_key', values.twitter_consumer_key);
//   if (values?.twitter_consumer_password) formData.append('twitter_consumer_password', values.twitter_consumer_password);
//   if (values?.twitter_application_token) formData.append('twitter_application_token', values.twitter_application_token);
//   if (values?.twitter_auth_token_secret) formData.append('twitter_auth_token_secret', values.twitter_auth_token_secret);
//   if (values?.sms_url) formData.append('sms_url', values.sms_url);
//   if (values?.sms_username) formData.append('sms_username', values.sms_username);
//   if (values?.sms_password) formData.append('sms_password', values.sms_password);
//   if (values?.sms_coding) formData.append('sms_coding', values.sms_coding);
//   if (values?.sms_sc) formData.append('sms_sc', values.sms_sc);

//   // Checkbox fields
//   formData.append('enable_fck_editor', values.enable_fck_editor ? 1 : 0);
//   formData.append('support_of_chinese_display', values.support_of_chinese_display ? 1 : 0);
//   formData.append('intermediate_page', values.intermediate_page ? 1 : 0);
//   formData.append('component_editor', values.component_editor ? 1 : 0);
//   formData.append('vod_support', values.vod_support ? 1 : 0);
//   formData.append('update_article_issue_date', values.update_article_issue_date ? 1 : 0);
//   formData.append('image_cms_data', values.image_cms_data ? 1 : 0);
//   formData.append('image_alt_data', values.image_alt_data ? 1 : 0);
//   formData.append('hide_reserved_images_default_value', values.hide_reserved_images_default_value ? 1 : 0);
//   formData.append('disable_page_plan', values.disable_page_plan ? 1 : 0);
//   formData.append('show_folding_line', values.show_folding_line ? 1 : 0);
//   formData.append('enable_edition', values.enable_edition ? 1 : 0);
//   formData.append('support_indesign_server', values.support_indesign_server ? 1 : 0);
//   formData.append('auto_assignment_generate', values.auto_assignment_generate ? 1 : 0);

//   // Time fields (only if printing)
//   if (isPrint) {
//     if (values?.time_from) {
//       const tf = isHHmmFormat(values.time_from)
//         ? values.time_from
//         : dayjs.utc(values.time_from).format('HH:mm');
//       formData.append('time_from', tf);
//     }
//     if (values?.time_to) {
//       const tt = isHHmmFormat(values.time_to)
//         ? values.time_to
//         : dayjs.utc(values.time_to).format('HH:mm');
//       formData.append('time_to', tt);
//     }
//   }

//   // Select & multi-select fields
//   if (values?.language?.value != null) formData.append('language', String(values.language.value));
//   if (values?.dir?.value != null) formData.append('dir', String(values.dir.value));
//   if (values?.issue_on?.value != null) formData.append('issue_on', String(values.issue_on.value));
//   if (values?.sub_type?.value != null) formData.append('sub_type', String(values.sub_type.value));

//   if (values?.related_channels_ids) {
//     values.related_channels_ids.forEach(item =>
//       formData.append('related_channels_ids[]', String(item.value))
//     );
//   }
//   if (values?.story_ids) {
//     values.story_ids.forEach(item =>
//       formData.append('story_ids[]', String(item.value))
//     );
//   }
//   if (activeList) {
//     activeList.forEach(item =>
//       formData.append('page_status_ids[]', String(item.pagestatus_id))
//     );
//   }
//   if (values?.retouch_images?.value != null) formData.append('retouch_images', String(values.retouch_images.value));
//   if (values?.social) {
//     values.social.forEach(item =>
//       formData.append('social[]', String(item.value))
//     );
//   }
//   if (values?.macros_preset_ids) {
//     values.macros_preset_ids.forEach(item =>
//       formData.append('macros_preset_ids[]', String(item.value))
//     );
//   }
//   if (values?.macros_ids) {
//     values.macros_ids.forEach(item =>
//       formData.append('macros_ids[]', String(item.value))
//     );
//   }
//   if (values?.template_publication_articles) {
//     values.template_publication_articles.forEach(item =>
//       formData.append('template_publication_articles[]', String(item.value))
//     );
//   }
//   if (values?.edition_ids) {
//     values.edition_ids.forEach(item =>
//       formData.append('edition_ids[]', String(item.value))
//     );
//   }
//   if (values?.default_template_story?.value != null)
//     formData.append('default_template_story', String(values.default_template_story.value));
//   if (values?.status) {
//     values.status.forEach(item =>
//       formData.append('status[]', String(item.value))
//     );
//   }
//   if (values?.section_language?.value != null)
//     formData.append('section_language', String(values.section_language.value));
//   if (values?.preset_id?.value != null)
//     formData.append('preset_id', String(values.preset_id.value));
//   if (values?.npressxt_presets_id?.value != null)
//     formData.append('npressxt_presets_id', String(values.npressxt_presets_id.value));
//   if (values?.enabled_social_field?.value != null)
//     formData.append('enabled_social_field', String(values.enabled_social_field.value));

//   // File fields
//   if (values?.image) formData.append('image', values.image);
//   if (values?.watermark) formData.append('watermark', values.watermark);

//   return formData;
// };

/**
 * Get navigation items based on platform
 * @param {Object} platform - Platform configuration
 * @returns {Array} - Navigation items
 */
export const getNavItems = (platform) => {
  const baseItems = [
    { icon: 'Info', title: 'General', href: '#generalInfo' },
    { icon: 'Info', title: 'Reference', href: '#reference' },
  ];

  let platformItems = [];

  if (platform.cms) {
    platformItems = [
      { icon: 'User', title: 'CMS', href: '#CMS' },
      { icon: 'User', title: 'Notifications Config', href: '#notificationsConfig' },
    ];
  } else if (platform.twitter) {
    platformItems = [
      { icon: 'User', title: 'Twitter', href: '#twitter' },
      { icon: 'User', title: 'Twitter Credentials', href: '#twitterCredentials' },
    ];
  } else if (platform.fb) {
    platformItems = [
      { icon: 'User', title: 'Facebook', href: '#facebook' },
      { icon: 'User', title: 'Facebook Credentials', href: '#facebookCredentials' },
    ];
  } else if (platform.sms) {
    platformItems = [
      { icon: 'User', title: 'Sms', href: '#sms' },
      { icon: 'User', title: 'Sms Configuration', href: '#smsConfiguration' },
    ];
  } else {
    platformItems = [
      { icon: 'User', title: 'Print', href: '#print' },
      { icon: 'Newspaper', title: 'Allowed Page Status', href: '#allowedPageStatus' },
    ];
  }

  const commonItems = [
    { icon: 'Settings', title: 'Template', href: '#template' },
    { icon: 'Book', title: 'Allowed Section', href: '#allowedSection' },
    { icon: 'Newspaper', title: 'Article', href: '#allowedArticleStatus' },
  ];

  return [...baseItems, ...platformItems, ...commonItems];
}; 