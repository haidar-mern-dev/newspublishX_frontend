import { Book, Info, Settings, User } from 'lucide-react';
import { PATHS } from '../../../routes/routePaths';

// Navigation breadcrumbs for the bulk user management page
export const BREADCRUMBS = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Bulk Users Management', to: PATHS.BULK_USERS_MANAGEMENT },
];

// Quick navigation items for form sections
export const NAV_ITEMS = [
  { icon: Info, title: 'General Information', href: '#generalInfo' },
  { icon: User, title: 'User Setting', href: '#userSetting' },
  {
    icon: Settings,
    title: 'Personalized Settings',
    href: '#personalizedSettings',
  },
  {
    icon: Book,
    title: 'User Preferences',
    href: '#userPreferences',
  },
];

// Field mappings for enabled checkboxes to their actual field names
export const FIELD_MAPPINGS = {
  languageEnabled: 'language_id',
  publicationEnabled: 'publication_id',
  sectionEnabled: 'section_id',
  articleStatusEnabled: 'article_status_id',
  articleFlagEnabled: 'article_flag_id',
  imageStatusEnabled: 'image_status_id',
  pageStatusEnabled: 'page_status_id',
  homePageEnabled: 'home_page',
  productionViewEnabled: 'production_view',
  pmDefaultViewEnabled: 'pm_default_view',
  mainPageDefaultViewEnabled: 'main_page_default_view',
  ipadDefaultPageEnabled: 'ipad_default_page',
  trackAdsDefaultViewEnabled: 'track_ads_default_view',
  userDefaultSearchCriteriaEnabled: 'user_default_search_criteria',
  adHostEnabled: 'ad_host_id',
  defaultArticleTypeSearchEnabled: 'default_article_type_search',
  userShortcutsEnabled: 'user_shortcuts',
  defaultArticlePageEnabled: 'default_article_page',
  pwSortEnabled: 'pw_sort',
  defaultPageEnabled: 'default_page',
  defaultFilterViewEnabled: 'default_filter_view',
  articleLeftPanelDisplayLimitEnabled: 'article_left_panel_display_limit',
  defaultNewsSearchCriteriaEnabled: 'default_news_search_criteria',
  titleFontFamilyEnabled: 'title_font_family',
  freeDrawingColorEnabled: 'user_free_drawing_default_color',
  fontFamilyEnabled: 'font_family',
  freeDrawingPenSizeEnabled: 'user_free_drawing_default_pen_size',
  expandBodyStyleEnabled: 'user_expand_body_style',
  autoRefreshRateEnabled: 'auto_refresh_rate',
  highPriorityNewsColorEnabled: 'high_priority_news_color',
  highlightNewItemsColorEnabled: 'highlight_new_items_color',
  manageArticlePageEnabled: 'manage_article_page',
  paperlessPageEnabled: 'paperless_page',
  defaultWebPublicationEnabled: 'default_web_publication',
  pubPageListEnabled: 'pub_page_list',
  chooseNotificationChannelsEnabled: 'choose_notification_channels',
  // missing ones
  defaultNewsFilterEnabled: 'default_news_filter',
  recentImagesPageDefaultViewEnabled: 'recent_images_page_default_view',
  defaultContentTypeEnabled: 'default_ContentType',
};

// Boolean fields that don't have an enabled/disabled checkbox
export const BOOLEAN_FIELDS = [
  'add_to_author',
  'show_in_assign',
  'create_my_basket',
  'allow_external_access',
  'enable_alert_new_page',
  'search_inside_filter',
  'preview_news_onclick',
  'news_marquee_display',
  'hide_preview_pane',
  'show_recent_news_pane',
  'show_only_flagged',
];

// All enabled fields for validation
export const ENABLED_FIELDS = [
  'languageEnabled',
  'publicationEnabled',
  'sectionEnabled',
  'articleStatusEnabled',
  'articleFlagEnabled',
  'imageStatusEnabled',
  'pageStatusEnabled',
  'homePageEnabled',
  'productionViewEnabled',
  'pmDefaultViewEnabled',
  'mainPageDefaultViewEnabled',
  'ipadDefaultPageEnabled',
  'trackAdsDefaultViewEnabled',
  'userDefaultSearchCriteriaEnabled',
  'adHostEnabled',
  'defaultArticleTypeSearchEnabled',
  'userShortcutsEnabled',
  'defaultArticlePageEnabled',
  'pwSortEnabled',
  'defaultPageEnabled',
  'defaultFilterViewEnabled',
  'articleLeftPanelDisplayLimitEnabled',
  'defaultNewsSearchCriteriaEnabled',
  'titleFontFamilyEnabled',
  'freeDrawingColorEnabled',
  'fontFamilyEnabled',
  'freeDrawingPenSizeEnabled',
  'expandBodyStyleEnabled',
  'autoRefreshRateEnabled',
  'highPriorityNewsColorEnabled',
  'highlightNewItemsColorEnabled',
  'manageArticlePageEnabled',
  'paperlessPageEnabled',
  'defaultWebPublicationEnabled',
  'pubPageListEnabled',
  'chooseNotificationChannelsEnabled',
];

