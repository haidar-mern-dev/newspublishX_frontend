// src/routes/routePaths.js

export const PATHS = {
  // Test Routes
  EDITOR_TEST: '/editor-test',
  
  // Public Routes
  HOME: '/',
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  TWO_FACTOR_AUTH: '/two-factor-auth',

  // UI Routes
  UI_FORM_ELEMENTS: '/ui/form_elements',
  ALL_MODALS: '/ui/all_modals',
  REORDER_ARTICLES: '/ui/reorder_articles',

  // Publish routes
  CMS_DASHBOARD: '/cms_dashboard',

  // Dashboard Routes
  DASHBOARD: '/dashboard/:id',

  // Editor Routes
  DIGITAL_BUILDER: '/digital_builder',
  EDIT_WIDGET: '/edit_widget',
  FORM_BUILDER: '/form_builder',
  ADD_BUILDER_MENU: 'add_builder_menu',

  // Main List Routes
  MAIN_LIST: '/main_list',
  STORIES_LIST: '/main_list/stories_list',
  STORIES_LIST2: '/main_list/stories_list2',
  MEDIA_LIST: '/main_list/media_list',

  // Ads Routes
  ADS_LIST: '/ads_list',
  AD_DETAIL: '/ad_detail/:id',
  CREATE_AD: '/new_ads',
  AD_STATUS: '/ad_statuses',
  VIEW_AD: '/view_ad',
  TRACK_ADS: '/track_ads',
  ADS_PLACEMENT: '/ads_placement',
  CLIENT: '/clients',
  AD_TYPES: '/ad_types',
  AD_PAGES: '/ad_pages',
  MANGE_AD_FIELDS: '/manage_ad_fields',
  ADS_REPRESENTATIVE: '/ads_representative',
  AD_PRODUCT: '/ad_products',
  AD_AGENCIES: '/ad_agencies',
  AD_CATEGORIES: '/ad_categories',
  AD_SIZES: '/ad_sizes',
  ADD_EDIT_AD_SIZES: '/add_edit_ad_sizes',
  RICH_EDITOR_CONFIG: 'rich_editor_config',

  // Event Routes
  EVENTS: '/plan/events',
  EVENT_DETAIL: 'event/:event_id',
  EVENT_TASK_STATUS: '/task_status',
  EVENTS_SEARCH: 'search_events',
  EVENTS_PLAN: 'events_plan',
  EVENT_DETAIL_NEW: 'event_detail_new/:event_id',
  MY_TASKS: 'my_tasks',
  ALL_TASKS: 'all_tasks',
  GROUP_TASKS: 'group_tasks',

  // Page Routes
  PAGE_TRACKER: '/page_tracker',
  PAGES_LIST: '/pages_list',
  PAGE_EDITIONS_LIST: '/page_editions',
  PAGE_STATUS: '/page_status',
  DOC_SIZE_PRESETS: '/doc_size_presets',
  PLUGINS_PREFERENCES: '/plugins_preferences',
  PLUGINS_PREFERENCES_EDIT: '/plugins_preferences_edit',
  PAGE_WORKFLOW: '/page_workflow',

  // Social Routes
  SOCIAL_SHARING: '/social_sharing',
  SHARED_TIMELINE: '/shared_timeline',

  // Admin Routes
  ADMIN_PAGE: '/administrator',

  // Role Management Routes
  ROLE_MANAGEMENT: '/roles_management',

  // Selection Management Routes
  SELECTION_MANAGEMENT: '/selection_management',

  // Story Routes
  STORY: '/story',
  STORY_DETAIL: '/story/:story_id/*',
  STORY_SEARCH_EVENTS: 'search/events',

  STORY_SEARCH: '/story/:story_id/search',
  TELEGRAM: '/story/:story_id/telegram',
  STORY_MEDIA_BUILDER: '/story/:story_id/storymediabuilder',
  STORY_STATUS: '/article_status',
  MANAGE_STORY_FLAGS: '/manage_story_flags',
  MANAGE_STORY_TYPE: '/manage_article_type',
  AI_ASSISTANT_ACTIONS: '/ai_assistant_actions',
  MANAGE_STORY_CATEGORIES: '/manage_article_categories',
  MACROS_MANAGER: '/macros_manager',
  PAGE_TRACKER_STORY_STATUS: '/page_tracker_story_status',
  PAPERLESS_STORY_STATUS: '/paperless_story_status',
  PUBLISH_ARTICLES_STORY_STATUS: '/publish_stories_story_status',
  FILTERS: '/filters',
  AI_STYLEBOOK: '/ai_stylebooks',
  AI_STYLEBOOK_ADD_EDIT: '/ai_stylebooks/add_edit',
  COMPONENTS_EDITOR: '/components_editor',

  // Image Status Route
  IMAGE_STATUS: '/image_status',
  FILE_UPLOAD_EXTENSIONS: '/file_upload_extensions',
  IMAGE_CMS_CATEGORY: '/image_c.m.s_category',
  IMAGE_DROPBOX_CATEGORY: '/image_dropbox_category',

  // Page Privileges Routes
  MANAGE_PAGE_PRIVILEGES: '/manage_page_privileges',

  MANAGE_MAQUETTES: 'manage_maquettes',

  // ManageRoles Section
  MANAGE_ROLES_SECTION: '/manage_roles_sections',
  DTP: '/dtp',
  THIRDPARTY_INTEGRATION_CONFIG: 'thirdparty_integration_config',
  ISSUE_NUMBER_MANAGEMENT: 'issue_number_management',
  CLARO_JOB_PANEL: 'claro_job_panel',
  ABOUT: 'about',
  EDIT_PROFILE: '/edit_profile',
  EDIT_PROFILE_PRIVILEGES: '/edit_profile/privileges',
  PARSERS: 'parsers',

  TEMPLATE_TYPES: '/template_types',
  TEXT_AMENDMENT: 'text_amendment',

  // Other Routes
  JS_EDITOR: '/js_editor',

  //Settings Routes
  SETTINGS: '/settings',
  ADMIN: '/administrator',
  PAGE_PRIVILEGES: '/page_privileges',

  //Article
  ARTICLE_LIST: '/articles',

  // News module
  NEWS_STATUS: '/news_statuses',
  NEWS_BASKETS: '/news_baskets',
  NEWS_FILTERS: '/news_filters',
  NEWS_PROVIDERS: '/news_providers',
  NEWS_MANAGER: '/news_manager',
  MANAGE_FILTER_PRIVILEGES_NEWS: '/manage_filter_privileges',
  NEWS_CATEGORIES: '/news_categories',
  MANAGE_CONFIGURATION: '/manage_configuration',
  NEWS_MANAGER_DASHBOARD: '/news_manager_dashboard',

  // Notifications and Logs
  USER_LOGS: '/user_logs',
  ADMINISTRATION_LOGS: '/administration_logs',
  EMAIL_ERROR_LOGS: '/email_error_logs',
  CMS_LOGS: '/cms_logs',
  PLUGIN_LOGS: '/plugin_logs',
  NOTIFICATIONS_CHANNELS: '/notifications_channels',
  CINER_LOGS: '/ciner_logs',
  MANAGE_FILTER_PRIVILEGES_STORIES: '/manage_normal_filters_privileges',
  IFRAME: '/iframe',

  // Print Pages
  PAGE_MANAGEMENT: '/page_management',
  PAPERLESS_MANAGEMENT: '/paperless_management',
  PAPERLESS_VALIDATION: '/paperless_validation',
  PAPERLESS_COMPARISON: '/paperless_comparison',
  PAPERLESS_PREVIEW: '/paperless_preview',
  PAPERLESS_PLANNING: '/paperless_planning',

  //menu
  MENU_SETTING: '/menu_settings',

  AD_HOST: '/ad_hosts',
  MY_COMPANY_DETAILS: '/company_details',
  BROADCAST_MESSAGE: '/broadcast_message',
  MAINTENANCE_MANAGEMENT: '/maintenance_management',
  LANG_GENERATION: '/lang_generation',
  NEWS_PRESS_RULES: '/newspress_rules',
  SCREEN_MANAGEMENT: '/screens_management',
  NPRESSXT_STYLES: '/npressxt_styles',
  NPRESSXT_STYLES_ADD_EDIT: '/npressxt_styles/add_edit/:id?',
  ARCHIVE_DELETE: '/archive_delete',
  CONFIG_AND_LANG: '/config_and_lang',
  // Templates
  TEMPLATES: '/templates',

  // users
  USER_MANAGEMENT: '/user_management',
  USER_MANAGEMENT_ADD_EDIT: '/user_management/add_edit/:id?',
  AUTHORS_MANAGEMENT: '/authors_management',
  BULK_USERS_MANAGEMENT: '/bulk_users_management',
  AUTHOR_ORGANIZATIONAL_UNITS: '/author_organisational_units',

  // groups
  GROUP_MANAGEMENT: '/groups_management',

  // C.M.S Management
  API_CONFIGURATION: '/api_configuration',
  DASHBOARD_CONFIGURATION: '/dashboard_configuration',
  ADFS_HOSTS: '/adfs_hosts',
  API_SYNC_CONF: '/api_sync_conf',
  SOCIAL_MEDIA_PLATFORM_SIZES: '/social_media_platform_sizes',
  IMAGE_BUILDER_TEMPLATES_MANAGER: '/image_builder_templates_manager',
  IMAGE_BUILDER_STYLES: '/image_builder_styles',

  // Authors Payments
  MANAGE_RATE_CARD: '/manage_rate_card',

  // Reports
  REPORTS: '/reports',
  LOGIN_REPORT: '/reports/users_login_report',
  STORIES_REPORT_GENERATOR: '/reports/reports_generator',
  USERS_EFFICIENCY: '/reports/np_articles_report',
  ARTICLES_REPORT: '/reports/articles_report',
  PAGE_PRODUCTION_REPORT: '/reports/page_production_report',
  PAGE_PRODUCTION_REPORT_VIEW: '/reports/page_production_report_view',
  PAGE_PRODUCTION_EFFICIENCY_REPORT:
    '/reports/page_production_efficiency_report',
  AUTHOR_REPORT: '/reports/author_reports',
  AUTHOR_REPORT_V2: '/reports/author_reports_v2',
  MADINA_AUTHOR_REPORT: '/reports/madina_author_report',
  PUBLICATIONS_AUTHORS_REPORT: '/reports/publications_authors_report',
  AUTHORS_PRODUCTIVITY_REPORT: '/reports/authors_productivity_report',
  GENERAL_SECTIONS_EFFICIENCY_REPORT: '/reports/general_sections_efficiency_report',
  GENERAL_QUIZZES_EFFICIENCY_REPORT: '/reports/general_quizzes_efficiency_report',
  ADS_GENERAL_SALES_REPORT: '/reports/ads_general_sales_report',
  ADS_DETAILED_DATA_REPORT: '/reports/ads_detailed_data_report',
  ARTICLES_TYPES_REPORT: '/reports/np_articles_types_report',
  VIEW_COUNT_REPORT: '/reports/view_count_report',
  EVENTS_REPORT: '/reports/events_report',
  ARCHIVE_NEWS_REPORT: '/reports/archive_news_report',
  PAGE_PRODUCTION_REPORT_NEW: '/reports/page_production_report_new',
  REPORTER_ARTICLE_TYPE: '/reports/reporter_article_type',

  // Channels
  SECTIONS_MANAGEMENT: '/sections_management',
  SUBSECTIONS_MANAGEMENT: '/subsections_management/:parentId',
  CHANNEL_MANAGER: '/publication_manager',
  CHANNEL_MANAGER_EDIT: '/publication_manager/edit/:id?',
  CROP_MANAGER: '/crop_publication/:id?',
  DUPLICATE_MANAGEMENT: '/duplicate_management',

  //
  MANAGE_CONTENT_TYPES: '/manage_content_types',
  MANAGE_CONTENT_TYPES_ADD_EDIT: '/manage_content_types/add_edit/:id?',

  /* Publish Window */
  PUBLISH_WINDOW: 'publish_window',

  /*integration*/
  INTEGRATION: '/integration',

  /*extractor*/
  EXTRACTOR: '/extractor',

  /*Libraries*/
  LIBRARIES: '/libraries',

  // Contributors
  AUTHORS_LIST: '/authors_list',
  AUTHORS_LIST_ADD_EDIT: '/authors_list/contract/add_edit',
  PAYMENTS: '/payments',
  EDIT_AUTHOR: '/authors_list/edit',
  VIEW_AUTHOR: '/authors_list/view',


  //print
  PREDEFINED_PLANS: '/predefined_plans',
  PREDEFINED_PLANS_EDIT: '/predefined_plans_edit',
  SYNCHRONISE_STORIES: '/synchronise_stories',
  POSTPONED_PAGES: '/postponed_pages',

  VIDEO_STREAMING: '/video_streaming_browse',
  VIDEO_STREAMING_UPLOAD: '/video_streaming_upload',

  // seo meta (admin)
  META_SEO_MANAGEMENT: '/meta_seo_manager',
  SEO_TAGS_MODULE: '/seo_tags',
};
