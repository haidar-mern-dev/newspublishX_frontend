import * as Yup from 'yup';
import { ENABLED_FIELDS, BOOLEAN_FIELDS } from './bulkUsersManagement.constants';

// Form initial values
export const INITIAL_VALUES = {
  // User Selection
  roles: [],
  user_ids: [],

  // Chosen fields for bulk update
  chosen_fields: [],

  // General Information
  language_id: '',
  languageEnabled: false,
  add_to_author: false,
  show_in_assign: false,
  create_my_basket: false,
  allow_external_access: false,

  // User Settings
  publication_id: '',
  publicationEnabled: false,
  section_id: '',
  sectionEnabled: false,
  article_status_id: '',
  articleStatusEnabled: false,
  article_flag_id: '',
  articleFlagEnabled: false,
  image_status_id: '',
  imageStatusEnabled: false,
  page_status_id: '',
  pageStatusEnabled: false,
  home_page: '',
  homePageEnabled: false,
  production_view: '',
  productionViewEnabled: false,
  pm_default_view: '',
  pmDefaultViewEnabled: false,
  main_page_default_view: '',
  mainPageDefaultViewEnabled: false,
  ipad_default_page: '',
  ipadDefaultPageEnabled: false,
  track_ads_default_view: '',
  trackAdsDefaultViewEnabled: false,
  user_default_search_criteria: '',
  userDefaultSearchCriteriaEnabled: false,
  ad_host_id: '',
  adHostEnabled: false,
  default_article_type_search: '',
  defaultArticleTypeSearchEnabled: false,
  user_shortcuts: '',
  userShortcutsEnabled: false,
  default_article_page: '',
  defaultArticlePageEnabled: false,
  pw_sort: '',
  pwSortEnabled: false,
  default_page: '',
  defaultPageEnabled: false,
  default_filter_view: '',
  defaultFilterViewEnabled: false,
  article_left_panel_display_limit: 20,
  articleLeftPanelDisplayLimitEnabled: false,
  enable_alert_new_page: false,
  search_inside_filter: false,

  // Personalized Settings
  default_news_search_criteria: '',
  defaultNewsSearchCriteriaEnabled: false,
  title_font_family: '',
  titleFontFamilyEnabled: false,
  title_font_family_criteria: '',
  title_font_color: '#000000',
  user_free_drawing_default_color: '#000000',
  freeDrawingColorEnabled: false,
  font_family: '',
  fontFamilyEnabled: false,
  font_family_criteria: '',
  user_free_drawing_default_pen_size: '',
  freeDrawingPenSizeEnabled: false,
  user_expand_body_style: '',
  expandBodyStyleEnabled: false,
  auto_refresh_rate: '',
  autoRefreshRateEnabled: false,
  high_priority_news_color: '#ff0000',
  highPriorityNewsColorEnabled: false,
  highlight_new_items_color: '#ffff00',
  highlightNewItemsColorEnabled: false,
  preview_news_onclick: false,
  news_marquee_display: false,
  hide_preview_pane: false,
  show_recent_news_pane: false,

  // User Preferences
  manage_article_page: '',
  manageArticlePageEnabled: false,
  paperless_page: '',
  paperlessPageEnabled: false,
  default_web_publication: '',
  defaultWebPublicationEnabled: false,
  pub_page_list: '',
  pubPageListEnabled: false,
  choose_notification_channels: '',
  chooseNotificationChannelsEnabled: false,
  show_only_flagged: false,
};

// Validation dependencies array
const VALIDATION_DEPENDENCIES = [
  ['languageEnabled', 'language_id'],
  ['publicationEnabled', 'publication_id'],
  ['sectionEnabled', 'section_id'],
  ['articleStatusEnabled', 'article_status_id'],
  ['articleFlagEnabled', 'article_flag_id'],
  ['imageStatusEnabled', 'image_status_id'],
  ['pageStatusEnabled', 'page_status_id'],
  ['homePageEnabled', 'home_page'],
  ['productionViewEnabled', 'production_view'],
  ['pmDefaultViewEnabled', 'pm_default_view'],
  ['mainPageDefaultViewEnabled', 'main_page_default_view'],
  ['ipadDefaultPageEnabled', 'ipad_default_page'],
  ['trackAdsDefaultViewEnabled', 'track_ads_default_view'],
  ['userDefaultSearchCriteriaEnabled', 'user_default_search_criteria'],
  ['adHostEnabled', 'ad_host_id'],
  ['defaultArticleTypeSearchEnabled', 'default_article_type_search'],
  ['userShortcutsEnabled', 'user_shortcuts'],
  ['defaultArticlePageEnabled', 'default_article_page'],
  ['pwSortEnabled', 'pw_sort'],
  ['defaultPageEnabled', 'default_page'],
  ['defaultFilterViewEnabled', 'default_filter_view'],
  ['articleLeftPanelDisplayLimitEnabled', 'article_left_panel_display_limit'],
  ['defaultNewsSearchCriteriaEnabled', 'default_news_search_criteria'],
  ['titleFontFamilyEnabled', 'title_font_family'],
  ['freeDrawingColorEnabled', 'user_free_drawing_default_color'],
  ['fontFamilyEnabled', 'font_family'],
  ['freeDrawingPenSizeEnabled', 'user_free_drawing_default_pen_size'],
  ['expandBodyStyleEnabled', 'user_expand_body_style'],
  ['autoRefreshRateEnabled', 'auto_refresh_rate'],
  ['highPriorityNewsColorEnabled', 'high_priority_news_color'],
  ['highlightNewItemsColorEnabled', 'highlight_new_items_color'],
  ['manageArticlePageEnabled', 'manage_article_page'],
  ['paperlessPageEnabled', 'paperless_page'],
  ['defaultWebPublicationEnabled', 'default_web_publication'],
  ['pubPageListEnabled', 'pub_page_list'],
  ['chooseNotificationChannelsEnabled', 'choose_notification_channels'],
];

// Form validation schema for bulk user operations
export const validationSchema = Yup.object()
  .shape({
    roles: Yup.array()
      .min(1, 'At least one role is required')
      .required('At least one role is required'),
    user_ids: Yup.array()
      .min(1, 'At least one user is required')
      .required('At least one user is required'),

    // Conditional validations - when enabled, field is required
    language_id: Yup.mixed().when('languageEnabled', {
      is: true,
      then: (schema) => schema.required('Language is required when enabled'),
    }),
    publication_id: Yup.mixed().when('publicationEnabled', {
      is: true,
      then: (schema) => schema.required('Channel is required when enabled'),
    }),
    section_id: Yup.mixed().when('sectionEnabled', {
      is: true,
      then: (schema) => schema.required('Section is required when enabled'),
    }),
    article_status_id: Yup.mixed().when('articleStatusEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Article Status is required when enabled'),
    }),
    article_flag_id: Yup.mixed().when('articleFlagEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Article Flag is required when enabled'),
    }),
    image_status_id: Yup.mixed().when('imageStatusEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Image Status is required when enabled'),
    }),
    page_status_id: Yup.mixed().when('pageStatusEnabled', {
      is: true,
      then: (schema) => schema.required('Page Status is required when enabled'),
    }),
    home_page: Yup.mixed().when('homePageEnabled', {
      is: true,
      then: (schema) => schema.required('Home Page is required when enabled'),
    }),
    production_view: Yup.mixed().when('productionViewEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Production View is required when enabled'),
    }),
    pm_default_view: Yup.mixed().when('pmDefaultViewEnabled', {
      is: true,
      then: (schema) =>
        schema.required('PM Default View is required when enabled'),
    }),
    main_page_default_view: Yup.mixed().when('mainPageDefaultViewEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Main Page Default View is required when enabled'),
    }),
    ipad_default_page: Yup.mixed().when('ipadDefaultPageEnabled', {
      is: true,
      then: (schema) =>
        schema.required('iPad Default Page is required when enabled'),
    }),
    track_ads_default_view: Yup.mixed().when('trackAdsDefaultViewEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Track Ads Default View is required when enabled'),
    }),
    user_default_search_criteria: Yup.mixed().when(
      'userDefaultSearchCriteriaEnabled',
      {
        is: true,
        then: (schema) =>
          schema.required('User Default Search Criteria is required when enabled'),
      }
    ),
    ad_host_id: Yup.mixed().when('adHostEnabled', {
      is: true,
      then: (schema) => schema.required('Ad Host is required when enabled'),
    }),
    default_article_type_search: Yup.mixed().when(
      'defaultArticleTypeSearchEnabled',
      {
        is: true,
        then: (schema) =>
          schema.required('Article Type Search is required when enabled'),
      }
    ),
    user_shortcuts: Yup.mixed().when('userShortcutsEnabled', {
      is: true,
      then: (schema) =>
        schema.required('User Shortcuts is required when enabled'),
    }),
    default_article_page: Yup.mixed().when('defaultArticlePageEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Default Article Page is required when enabled'),
    }),
    pw_sort: Yup.mixed().when('pwSortEnabled', {
      is: true,
      then: (schema) => schema.required('PW Sort is required when enabled'),
    }),
    default_page: Yup.mixed().when('defaultPageEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Default Page is required when enabled'),
    }),
    default_filter_view: Yup.mixed().when('defaultFilterViewEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Default Filter View is required when enabled'),
    }),
    article_left_panel_display_limit: Yup.mixed().when(
      'articleLeftPanelDisplayLimitEnabled',
      {
        is: true,
        then: (schema) =>
          schema.required('Display Limit is required when enabled'),
      }
    ),
    default_news_search_criteria: Yup.mixed().when(
      'defaultNewsSearchCriteriaEnabled',
      {
        is: true,
        then: (schema) =>
          schema.required('News Search Criteria is required when enabled'),
      }
    ),
    title_font_family: Yup.mixed().when('titleFontFamilyEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Title Font Family is required when enabled'),
    }),
    user_free_drawing_default_color: Yup.mixed().when(
      'freeDrawingColorEnabled',
      {
        is: true,
        then: (schema) =>
          schema.required('Free Drawing Color is required when enabled'),
      }
    ),
    font_family: Yup.mixed().when('fontFamilyEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Font Family is required when enabled'),
    }),
    user_free_drawing_default_pen_size: Yup.mixed().when(
      'freeDrawingPenSizeEnabled',
      {
        is: true,
        then: (schema) => schema.required('Pen Size is required when enabled'),
      }
    ),
    user_expand_body_style: Yup.mixed().when('expandBodyStyleEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Expand Body Style is required when enabled'),
    }),
    auto_refresh_rate: Yup.mixed().when('autoRefreshRateEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Auto Refresh Rate is required when enabled'),
    }),
    high_priority_news_color: Yup.mixed().when('highPriorityNewsColorEnabled', {
      is: true,
      then: (schema) =>
        schema.required('High Priority Color is required when enabled'),
    }),
    highlight_new_items_color: Yup.mixed().when(
      'highlightNewItemsColorEnabled',
      {
        is: true,
        then: (schema) =>
          schema.required('Highlight Color is required when enabled'),
      }
    ),
    manage_article_page: Yup.mixed().when('manageArticlePageEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Manage Article Page is required when enabled'),
    }),
    paperless_page: Yup.mixed().when('paperlessPageEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Paperless Page is required when enabled'),
    }),
    default_web_publication: Yup.mixed().when('defaultWebPublicationEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Web Publication is required when enabled'),
    }),
    pub_page_list: Yup.mixed().when('pubPageListEnabled', {
      is: true,
      then: (schema) =>
        schema.required('Pub Page List is required when enabled'),
    }),
    choose_notification_channels: Yup.mixed().when(
      'chooseNotificationChannelsEnabled',
      {
        is: true,
        then: (schema) =>
          schema.required('Notification Channels is required when enabled'),
      }
    ),
  }, VALIDATION_DEPENDENCIES)
  .test(
    'at-least-one-field',
    null, // message will come from createError
    function (values) {
      const hasEnabledField = ENABLED_FIELDS.some(
        (field) => values[field] === true
      );
      const hasBooleanField = BOOLEAN_FIELDS.some(
        (field) => values[field] === true
      );

      console.log(hasEnabledField, hasBooleanField, 'validation check');

      if (!hasEnabledField && !hasBooleanField) {
        return this.createError({
          message: 'Please select at least one field to update',
          path: 'atLeastOneField', // This creates a form-level error
        });
      }

      return true;
    }
  );

