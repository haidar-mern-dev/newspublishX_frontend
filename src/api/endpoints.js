/**
 * API Endpoints Configuration
 * Contains all API endpoint definitions organized by feature
 */
export const endPoints = {
  auth: {
    login: '/auth/login',
    forgotPassword: '/auth/reset_password/request',
    otp: '/auth/reset_password/verify_otp',
    resetPassword: '/auth/reset_password/submit',
    googleLogin: '/auth/login/google',
  },
  admin: {
    getImageStatus: '/admin/image_statuses',
    getImageStatusList: '/admin/image_statuses/list',
    addImageStatus: '/admin/image_statuses/store',
    updateImageStatus: '/admin/image_statuses/update',
    deleteImageStatus: '/admin/image_statuses/delete',
    sitemapData: '/admin/sitemap',
    getNewsStatus: '/admin/news_statuses',
    getNewsStatusList: '/admin/news_statuses/list',
    addNewsStatus: '/admin/news_statuses/store',
    updateNewsStatus: '/admin/news_statuses/update',
    deleteNewsStatus: '/admin/news_statuses/delete',
    // page status
    getPageStatus: '/admin/page_statuses',
    addPageStatus: '/admin/page_statuses/store',
    updatePageStatus: '/admin/page_statuses/update',
    deletePageStatus: '/admin/page_statuses/delete',
    pagePrivileges: '/admin/page_privileges',
    updatePagePrivileges: '/admin/page_privileges/update',
    // ad
    getAdStatus: '/admin/ad_statuses',
    getAdStatusList: '/admin/ad_statuses/list',
    addAdStatus: '/admin/ad_statuses/store',
    updateAdStatus: '/admin/ad_statuses/update',
    deleteAdStatus: '/admin/ad_statuses/delete',
    // story status
    getStoryStatus: '/admin/story_statuses',
    addStoryStatus: '/admin/story_statuses/store',
    updateStoryStatus: '/admin/story_statuses/update',
    deleteStoryStatus: '/admin/story_statuses/delete',

    // task -> event
    getTaskStatus: '/admin/task_statuses',
    getTaskStatusList: '/admin/task_statuses/list',
    addTaskStatus: '/admin/task_statuses/store',
    updateTaskStatus: '/admin/task_statuses/update',
    deleteTaskStatus: '/admin/task_statuses/delete',

    // roles
    getRoles: '/admin/users/roles',
    integrationCategories: '/settings/integrations',

    // news basket
    getNewsBasket: '/admin/news_basket',
    deleteNewsBasket: '/admin/news_basket/delete',
    addNewsBasket: '/admin/news_basket/store',
    updateNewsBasket: '/admin/news_basket/update',
    // logs
    getEmailErrorLogs: '/admin/email_error_logs',
    deleteEmailErrorLogs: '/admin/email_error_logs/delete',
    getAdministrationLogs: '/admin/administration_logs',
    getUserLogs: '/admin/user_logs',
    getPluginLogs: '/admin/plugin_logs',

    // Configuration and Settings
    getMenuSetting: '/admin/menu_settings',
    menuSettingAction: '/admin/menu_settings/toggle_menu_settings',

    getUserList: '/admin/users/users_list',
    getLogList: '/admin/administration_logs/actions_list',
    getUserLogList: '/admin/user_logs/actions_list',

    // user -> Author management
    getAuthorManagement: '/admin/authors_management',
    getAdminChannelsList: '/admin/channels/list',
    getAdminOrganizationalList: '/admin/organizational_units/list',
    getAuthorSectionByChannelID: '/admin/sections/list_by_channel_ids',
    getAllSections: '/admin/sections/list_all',
    getCountriesList: '/stories/story_countries',
    importRoleInAuthor: '/admin/authors_management/import',
    authorDeactivate: '/admin/authors_management/bulk_deactivate',
    addAuthorToPublication: '/admin/authors_management/add_authors_publication',
    addAuthor: '/admin/authors_management/store',
    updateAuthor: '/admin/authors_management/update',
    removeAuthorFromPublication:
      '/admin/authors_management/remove_authors_publication',
    deleteAuthor: '/admin/authors_management/delete',
    mergeAuthors: '/admin/authors_management/merge_authors',
    authorActivate: '/admin/authors_management/bulk_activate',
    getAuthorData: '/admin/authors_management/show',

    // group management
    getGroupManagementList: '/admin/groups_management',
    getGroupManagement: '/admin/groups_management/list',
    addGroup: '/admin/groups_management/store',
    updateGroup: '/admin/groups_management/update',
    showGroup: '/admin/groups_management/show',
    deleteGroup: '/admin/groups_management/delete',
    mergeUsersToGroup: '/admin/groups_management/toggle_users_group',

    // ad Agency
    getAdAgencies: '/admin/ad_agencies_management',
    addAdAgencies: '/admin/ad_agencies_management/store',
    editAdAgencies: '/admin/ad_agencies_management/update',
    deleteAdAgencies: '/admin/ad_agencies_management/delete',
    // ad category
    getAdCategories: '/admin/ad_categories',
    addAdCategories: '/admin/ad_categories/store',
    deleteAdCategories: '/admin/ad_categories/delete',
    editAdCategories: '/admin/ad_categories/update',
    // ad type
    getAdTypes: '/admin/ad_types',
    addAdTypes: '/admin/ad_types/store',
    deleteAdTypes: '/admin/ad_types/delete',
    editAdTypes: '/admin/ad_types/update',
    // ad client
    getAdClients: '/admin/clients_management',
    addAdClients: '/admin/clients_management/store',
    deleteAdClients: '/admin/clients_management/delete',
    editAdClients: '/admin/clients_management/update',
    // ad representative
    getAdRepresentatives: '/admin/ads_representative',
    addAdRepresentatives: '/admin/ads_representative/store',
    deleteAdRepresentatives: '/admin/ads_representative/delete',
    editAdRepresentatives: '/admin/ads_representative/update',
    // ad product
    getAdProducts: '/admin/ad_products_management',
    addAdProducts: '/admin/ad_products_management/store',
    deleteAdProducts: '/admin/ad_products_management/delete',
    editAdProducts: '/admin/ad_products_management/update',

    //Template
    getTemplate: '/admin/template_types',
    getTemplateById: '/admin/template_types/show',
    addTemplate: '/admin/template_types/store',
    updateTemplate: '/admin/template_types/update',
    deleteTemplate: '/admin/template_types/delete',

    // document size presets
    getDocumentSizePresets: '/admin/document_size_preset',
    getDocumentSizePresetsById: '/admin/document_size_preset/show',
    addDocumentSizePresets: '/admin/document_size_preset/store',
    updateDocumentSizePresets: '/admin/document_size_preset/update',
    deleteDocumentSizePresets: '/admin/document_size_preset/delete',
    duplicateSizePresets: '/admin/document_size_preset/duplicate',
    deleteMultiSizePresets: '/admin/document_size_preset/delete',

    // ad Page
    getAdPage: '/admin/ads_page',
    addAdPage: '/admin/ads_page/store',
    deleteAdPage: '/admin/ads_page/delete',
    editAdPage: '/admin/ads_page/update',

    //media cms category
    getMediaCmsCategory: '/admin/media_cms_category',
    addMediaCmsCategory: '/admin/media_cms_category/store',
    updateMediaCmsCategory: '/admin/media_cms_category/update',
    deleteMediaCmsCategory: '/admin/media_cms_category/delete',
    // editMediaCmsCategory: '/admin/media_cms_category/edit',

    // manage story flag
    getManageStoryFlag: '/admin/story_flags',
    addManageStoryFlag: '/admin/story_flags/store',
    deleteManageStoryFlag: '/admin/story_flags/delete',
    updateManageStoryFlag: '/admin/story_flags/update',

    //Integration
    getConfigurationData: '/admin/third_party_integration_config/show',
    updateConfigurationData: '/admin/third_party_integration_config/update',
    changeActivateStatus: '/settings/integrations/change-activate',

    getCompanyDetails: '/admin/my_company_details/show',
    updateCompanyDetails: '/admin/my_company_details/update',
    getAdHosts: '/admin/ad_hosts',
    getConfigurationsCategories: '/admin/app_configurations',
    getConfigurationsCategoriesDropdownList:
      '/admin/app_configurations/categories',
    addAdHost: '/admin/ad_hosts/store',
    getAdHostsList: '/admin/ad_hosts/list',
    showAdhostFullDetail: '/admin/ad_hosts/show',
    updateAdHost: '/admin/ad_hosts/update',
    deleteAdHost: '/admin/ad_hosts/delete',

    //macros
    getMacrosWithPagination: '/admin/macros_manager',
    getMacrosList: '/admin/macros_manager/list',
    createMacro: '/admin/macros_manager/store',
    getMacrosPresets: '/admin/macros_manager/macros_presets',
    showMacroManagement: '/admin/macros_manager/show',
    deleteMacro: '/admin/macros_manager/delete',
    notificationsChannels: '/admin/notifications_channels',
    addNotificationsChannel: '/admin/notifications_channels/store',
    deleteChannelNotification: '/admin/notifications_channels/delete',
    getNotificationData: '/admin/notifications_channels/show',
    updateChannel: '/admin/notifications_channels/update',
    updateMacro: '/admin/macros_manager/update',
    addPreset: '/admin/macros_manager/macros_presets/create',
    updateConfigValue: '/admin/app_configurations/update',
    syncConfiguration: '/admin/app_configurations/sync',
    generateConfiguration: '/admin/app_configurations/generate',
    getAdFieldsList: '/admin/ad_fields_list',
    updateAdField: '/admin/ad_fields_list/update',

    // Author Organizational Units
    getAuthorOrganizationalList: '/admin/organizational_units',
    addAuthorOrganizationalUnit: '/admin/organizational_units/store',
    deleteAuthorOrganizationalUnit: '/admin/organizational_units/delete',
    updateAuthorOrganizationalUnit: '/admin/organizational_units/update',

    // ADFS Hosts
    getAdfsHosts: '/admin/adfs_hosts',

    //AI
    getAiAssistantData: '/admin/ai_assistant_actions',
    saveAiAssistant: '/admin/ai_assistant_actions/store',
    updateAiAssistant: '/admin/ai_assistant_actions/update',
    getAiFullData: '/admin/ai_assistant_actions/show',
    AiAssistantDelete: '/admin/ai_assistant_actions/delete',

    //Screens Management
    getScreensManagement: '/admin/screens_management',
    getScreensManagementTypes: '/admin/screens_management/screen_types',
    getNewsFilters: '/filters/news_filters_list',
    addScreenManagement: '/admin/screens_management/store',
    deleteScreenManagement: '/admin/screens_management/delete',
    updateScreenManagement: '/admin/screens_management/update',
    getScreenDetails: '/admin/screens_management/show',

    //News Manager
    getNewsManager: '/news_items/news_providers',

    //Rate Card
    getRateCard: '/admin/manage_rate_card',
    deleteRateCard: '/admin/manage_rate_card/delete',
    getStoryTypes: '/admin/manage_rate_card/story_types',
    showAuthorRateCard: '/admin/manage_rate_card/show',
    storeAuthorRateCard: '/admin/manage_rate_card/store',
    updateAuthorRateCard: '/admin/manage_rate_card/update',

    //Broadcast Message
    getBroadcastMessage: '/admin/broadcast_message/show',
    updateBroadcastMessage: '/admin/broadcast_message/update',

    // Manage roles Section
    getManageRolesSection: '/admin/manage_roles_sections',
    updateManageRolesSection: '/admin/manage_roles_sections/update-status',

    //Ads Sizes
    getAdsSizes: '/admin/ads_sizes',
    showAdsSizes: '/admin/ads_sizes/show',
    deleteAdsSizes: '/admin/ads_sizes/delete',
    addAdsSize: '/admin/ads_sizes/store',
    updateAdsSizes: '/admin/ads_sizes/update',

    // ai stylebook
    getAiStylebooks: '/admin/ai_stylebooks',
    addAiStylebooks: '/admin/ai_stylebooks/store',
    updateAiStylebooks: '/admin/ai_stylebooks/update',
    deleteAiStylebooks: '/admin/ai_stylebooks/delete',
    generatePrompt: '/admin/ai_stylebooks/generate_prompt',
    getAiStylebooksList: '/admin/ai_stylebooks/list',

    // news press rules
    getNewsPressRules: '/admin/news_press_rules',
    addNewsPressRules: '/admin/news_press_rules/store',
    deleteNewsPressRules: '/admin/news_press_rules/delete',

    // Manage story types
    getArticleTypes: '/admin/manage_article_types',
    addArticleTypes: '/admin/manage_article_types/store',
    updateArticleTypes: '/admin/manage_article_types/update',
    deleteArticleTypes: '/admin/manage_article_types/delete',

    // news press dropdown
    getStoryCategoriesList: '/admin/story_categories/list',
    getArticleStatus: '/admin/story_statuses/list',

    // page status
    pageStatus: '/admin/pages/statuses',

    //maintenance management
    managementActions: '/admin/maintenance_management/actions_list',

    //api config
    apiConfigList: '/admin/api_configurations',
    apiTypeOptions: '/admin/api_configurations/available_types',
    createApiConfig: '/admin/api_configurations/store',
    deleteApiConfig: '/admin/api_configurations/delete',
    getApiConfigById: '/admin/api_configurations/show',
    updateApiConfig: '/admin/api_configurations/update',
    apiConfigDropdownList: '/admin/api_configurations/list',

    // story category
    getStoryCategories: '/admin/story_categories',
    getStoryCategoriesById: '/admin/story_categories/show',
    addStoryCategories: '/admin/story_categories/store',
    updateStoryCategories: '/admin/story_categories/update',
    deleteStoryCategories: '/admin/story_categories/delete',
    getStoryCategoriesTypes: '/admin/story_categories/types',
    getStoryCategoriesLinkTo: '/admin/story_categories/list',
    getStoryCategoriesChannelTypes:
      '/admin/story_categories/category_channel_types_list',

    // API Sync Configuration
    getSyncConfigurationsServerList: '/admin/api_sync_configurations/servers',
    getSyncConfigurations: '/admin/api_sync_configurations',
    updateSyncConfigurations: '/admin/api_sync_configurations/update',

    //Social Media Platform Sizes
    getSocialMediaPlatformSizes: '/admin/social_media_platform_sizes',
    addSocialMediaPlatformSizes: '/admin/social_media_platform_sizes/store',
    getSocialMediaPlatformSizesById: '/admin/social_media_platform_sizes/show',
    updateSocialMediaPlatformSizes: '/admin/social_media_platform_sizes/update',
    deleteSocialMediaPlatformSizes: '/admin/social_media_platform_sizes/delete',

    // File Upload Extensions
    getFileUploadExtensions: '/admin/file_upload_extensions',
    addFileUploadExtensions: '/admin/file_upload_extensions/store',
    getFileUploadExtensionsById: '/admin/file_upload_extensions/show',
    updateFileUploadExtensions: '/admin/file_upload_extensions/update',
    deleteFileUploadExtensions: '/admin/file_upload_extensions/delete',

    //Mime Type
    getMimeType: '/admin/file_upload_extensions/mime_types',

    // Manage News Filter Filters Privileges
    getManageFiltersPrivilege: '/admin/manage_filters_privilege',
    updateManageFiltersPrivilege: '/admin/manage_filters_privilege/update',
    getManageFiltersPrivilegeList: '/filters/news_filters_list',

    // channel manager
    getChannelTypesList: '/admin/channel_manager/channel_types', // id and value
    //  Get Story Categories List GET /api/admin/story_categories/list
    getChannelManager: '/admin/channel_manager',
    addChannelManager: '/admin/channel_manager/store',
    duplicateChannelManager: '/admin/channel_manager/duplicate',
    deleteChannelManager: '/admin/channel_manager/delete',
    getChannelManagerById: '/admin/channel_manager/show',
    updateChannelManager: '/admin/channel_manager/update',
    udpateChannelManagerStatus: '/admin/channel_manager/toggle_status',

    // crop manager
    getCropManager: '/admin/crop_manager',
    addCropManager: '/admin/crop_manager/store',
    updateCropManager: '/admin/crop_manager/update',
    deleteCropManager: '/admin/crop_manager/delete',

    // (give story list according to docs description)
    templateList: '/admin/stories/template_list',
    // NpressXT_presets list
    npressPresetList: '/admin/npress_preset/list',

    documentSizePresetList: '/admin/document_size_preset/list',

    editionList: '/admin/channels/editions',
    // Retouch images dropdown in channel manager
    scriptActions: '/admin/script_actions/list',

    //Language Management
    getLanguageManagement: '/admin/language_managements',
    addLanguageManagement: '/admin/language_managements/store',
    deleteLanguageManagement: '/admin/language_managements/delete',
    updateLanguageManagement: '/admin/language_managements/update',
    getLanguageManagementById: '/admin/language_managements/show',
    syncLanguageManagement: '/admin/language_managements/sync',

    // maintanance management
    getMaintenanceManagement: '/admin/maintenance_management',
    addMaintenanceManagement: '/admin/maintenance_management/store',
    deleteMaintenanceManagement: '/admin/maintenance_management/delete',
    updateProcessMaintenanceManagement:
      '/admin/maintenance_management/update_process',
    runNowMaintenanceManagement: '/admin/maintenance_management/run_now',
    reorderMaintenanceManagement: '/admin/maintenance_management/reorder',

    // Role Management
    getManagementRole: '/admin/roles_management',
    addRole: '/admin/roles_management/store',
    updateRole: '/admin/roles_management/update',
    deleteRole: '/admin/roles_management/delete',
    duplicateRole: '/admin/roles_management/duplicate',
    getPrivilegeInheritance: '/admin/roles_management/inherit_options',
    getLeftMenu: '/admin/roles_management/left_menu',
    getRoleDetailsPrivilege: '/admin/roles_management/show',
    updateRolePrivilege: '/admin/roles_management/update_privileges',

    // section management
    getSectionManagement: '/admin/sections_management/',
    addSectionManagement: '/admin/sections_management/store',
    getSectionDetailsById: '/admin/sections_management/show',
    updateSectionManagement: '/admin/sections_management/update',
    deleteSectionManagement: '/admin/sections_management/delete',
    reorderSectionManagement: '/admin/sections_management/re-order',
    mergeSections: '/admin/sections_management/merge_sections',
    sectionModificationTime: '/admin/sections_management/modification_time',
    showCustomFields: '/admin/sections_management/custom_fields/show',
    updateCustomField: '/admin/sections_management/custom_fields/update',
    // sub section
    // get sub custom
    // update sub custom
    getSubSection: '/admin/sections_management/sub_section',
    addSubSection: '/admin/sections_management/sub_section/store',
    deleteSubSection: '/admin/sections_management/sub_section/delete',
    getSubSectionById: '/admin/sections_management/sub_section/show',
    updateSubSection: '/admin/sections_management/sub_section/update',
    subSectionModificationTime:
      '/admin/sections_management/sub_section/modification_time',
    showSubSectionCustomFields: '/admin/sections_management/show_custom_fields',
    updateSubSectionCustomField:
      '/admin/sections_management/update_custom_fields',

    amendoPresets: '/admin/script_actions/amendo_presets', // in channel manager it used as retouch images

    //Duplicate Manager
    getDuplicateManager: '/admin/duplicate_management',
    deleteDuplicateManager: '/admin/duplicate_management/delete',
    showDuplicateManager: '/admin/duplicate_management/show',
    addNewPreset: '/admin/duplicate_management/store',
    updateDuplicateManager: '/admin/duplicate_management/update',

    // dashboard configurations
    getDashboardConfiguration: '/admin/dashboard_configuration',
    addDashboardConfiguration: '/admin/dashboard_configuration/store',
    updateDashboardConfiguration: '/admin/dashboard_configuration/update',
    deleteDashboardConfiguration: '/admin/dashboard_configuration/delete',
    showDashboardConfiguration: '/admin/dashboard_configuration/show',

    // Components Editor
    getComponentsEditor: '/admin/components_editor',
    addComponentsEditor: '/admin/components_editor/store',
    updateComponentsEditor: '/admin/components_editor/update',
    deleteComponentsEditor: '/admin/components_editor/delete',
    showComponentsEditor: '/admin/components_editor/show',
    componentTypesList: '/admin/components_editor/component_types',

    // user management
    getUserManagement: '/admin/user_management',
    addNewUser: '/admin/user_management/create',
    updateUser: '/admin/user_management/update',
    showUserById: '/admin/user_management/show',
    mapUsers: '/admin/user_management/map_users',
    enableDisableUser: '/admin/user_management/enable_disable_user',
    deleteUser: '/admin/user_management/delete',
    duplicateUser: '/admin/user_management/duplicate',
    getUserExportData: '/admin/user_management/export_users',
    bulkUserManagement: '/admin/bulk_users_management',
    getStoryFlags: '/admin/story_flags/list',

    getHomePage: '/admin/home_page/list',

    allowedCmsChannel: '/admin/channels/allowed_cms_channel',

    allowedFilters: '/admin/filters/allowed_filters', //

    getAdminNewsFilters: '/admin/filters/news_filters_list',

    getPageEditorPermissionList: '/admin/page_editor/permission_list',

    channelNumberOfPages: '/admin/channels/channel_number_of_pages',

    getFilterList: '/admin/filters/filters_list', // end list
    getPagesChannel: '/admin/pages/channel_pages',

    //Content Types
    getContentTypesList: '/admin/manage_content_types/list',
    getContentTypes: '/admin/manage_content_types',
    deleteContentType: '/admin/manage_content_types/delete',
    createContentType: '/admin/manage_content_types/store',
    updateContentType: '/admin/manage_content_types/update',
    showContentType: '/admin/manage_content_types/show',
  },
  user: {
    getUserInfo: '/users/user_info',
    getMyProfile: '/users/my_profile',
    updateMyProfile: '/users/my_profile/update',
    getAllowedHomePageList: '/users/allowed_home_page_list',
    getMoreDetails: '/users/my_profile/more_details',
    getChannels: '/users/my_profile/channels',
    updateChannels: '/users/my_profile/channels/update',
    getUsersByRoles: '/users/by_roles',
    getUserByGroup: '/users/get_users_by_group',
  },
  navigation: {
    listNavigation: '/menu/items',
    listNavigationAddStar: '/menu/star_menu_item',
    quickLinkMenu: '/menu/quick_links_menu',
    storyNavigation: '/story_left_panel/story_left_panel_items',
  },
  dashboard: {
    getDashboardData: '/menu/analytics_item_data',
  },

  stories: {
    storiesFilter: '/filters/categorized_filters',
    storiesImages: '/story_left_panel/search_free_images',
    storiesYoutube: '/story_left_panel/search_youtube_videos',
    storiesEvents: '/story_left_panel/events',
    storiesTelegram: '/story_left_panel/telegram_view_data',
    createNewStory: '/stories/create_new_story',
    addStoryComments: '/stories/add_story_comment',
    getStoryComments: '/stories/story_comments',
    deleteStoryComments: '/stories/delete_story_comment',
    editStoryComment: '/stories/edit_story_comment',
    updateStoryReadStatus: '/stories/set_story_comment_as_read',
    getStoryContentPages: '/stories/content_types',
    getStoryData: '/stories/story_data',
    statusOptions: '/story_statuses/allowed_story_statuses?us_type=1',
    changeStoryStatus: '/stories/change_stories_status',
    storiesAction: '/stories/story_actions',
    storyCheckout: '/stories/checkout',
    getGroups: '/users/groups',
    getEvents: '/events/story_events',
    getAllTasks: '/stories/tasks',
    getMyGroupTasks: '/stories/my_group_tasks',
    getMyTasks: '/stories/my-tasks',
    createTask: '/stories/task',
    updateTask: '/stories/task',
    searchEvents: '/events/search_events',
    eventLogs: '/events/events_logs',
    allEvents: '/events/all_events',
    eventCount: '/events/count',
    showEventDetails: '/events/show_event',
    eventRelatedTasks: '/events/related_tasks',
    deleteTask: '/stories/task',
    eventRelatedArticles: '/events/related_stories',
    generalPrepareStoryForm: '/stories/prepare_story_form',
    storyComparison: '/stories/story_comparison',
    getSimilarData: '/stories/story_ranked_comparison',

    savePoll: '/stories/update_story_poll',
    getPollData: '/stories/story_poll_data',
    list: '/stories',
    storyInfo: '/stories/story_summary_data',
    listPrepareStory: '/stories/get_stories_for_internal_relations',
    getPublication: '/channels/allowed_channels',
    getSection: '/sections/allowed_sections',
    getSubSection: '/subsections/section_subsections',
    addPixabayImage: '/stories/add_story_media_from_url',
    getPageNumbers: '/stories/page_numbers',
    storySeoAnalytics: '/stories/story_seo_analytics',
    storyCategoresData: '/stories/story_categories_data',
    createEvent: '/events/create_article_event',
    getUserList: '/admin/users/users_list',

    //filter
    storiesManageFilter: '/filters/management/categories',
    storiesManageFilterContent: '/filters/management/category_filters',
    filtersOperation: '/filters/management/category_filters',
    storiesUsers: '/users/all_user_roles',
    getStoryFlags: '/story_flags',
    getLanguages: '/languages',
    postponeStory: '/stories/postpone_story',

    //popups
    storyRevisionLogs: '/stories/story_logs',
    duplicateArticle: '/stories/duplicate_story',
    storyPreview: '/stories/cms_story_preview_data',
    storyRelatedMedia: '/media/story_related_media',
    compareRevisionLogs: '/stories/story_revisions_comparison_data',
    subStories: '/stories/story_sub_stories',
    checkinNoSave: '/stories/checkin_story_without_saving',
    mergeStories: '/stories/merge_stories',
    publishStory: '/stories/publish_story',

    //prepare story
    autoSaveStory: '/stories/story_auto_save',
    getAiAssistant: '/stories/generate_story_category_ai_text',
    updateStory: '/stories/update_story',

    // publish story
    checkStoryEligibility: '/stories/story_edit_page_data',
    saveAndPublishStory: '/stories/publish_story',

    // AI
    storiesTextAI: '/stories/generate_ai_text',
    aiActionButton: '/stories/ai_data',
  },
  media: {
    list: '/media',
    mediaInfo: '/media/media_information',
    storyInfo: '/stories/story_info',
    updateMedia: '/media/update_media',
    addToBasket: '/media/add_media_to_basket',

    linkToStory: '/story_left_panel/link_media',

    //upload media
    uploadMedia: '/media/upload_story_media',
    storyPendingMedia: '/media/story_pending_media',
    saveMedia: '/media/submit_story_pending_media',
    statusChangeMulti: '/media/change_media_status',

    //download media
    mediaDownload: '/media/download_media',
    downloadAllMedia: '/media/download_all_story_media',

    allowedStatuses: '/media/allowed_media_statuses',
    deletePendingMedia: '/media/story_pending_media_item',
    mediaOptions: '/media/media_actions',
    deleteMedia: '/media/delete_media_item',

    // comments
    mediaComments: '/media/media_comments',
    addMediaComment: '/media/add_media_comment',
    updateMediaComment: '/media/edit_media_comment',
    deleteMediaComment: '/media/delete_media_comment',

    // logs
    mediaItemsLogs: '/media/media_items_logs',

    //filter
    mediaCategories: '/media/media_categories',
    revertMediaImage: '/media/revert_media',
    reserveMedia: '/media/reserve',
    deliverMedia: '/media/deliver_media',

    //focal point
    setFocalPoint: '/media/set_focal_point',
    setMediaEditor: '/media/edit_media',

    allowedMediaStatuses: '/media/allowed_media_statuses',
  },

  news: {
    list: '/news_items',
    removeFromNewsBasket: '/news_items/remove_news_items_from_basket',
    filter: '/filters/categorized_filters',
    getNewsStatus: '/news_items/statuses',
    filterContent: '/filters/management/category_filters',
    filterContentList: '/filters/management/category_filters_list',
    setFavourite: '/filters/management/category_filters_list',
    newsBasketsList: '/news_items/basket_items',
    deleteNewsItem: '/news_items',
    getFilterCategories: '/filters/management/category_filters',
    addToNewsBasket: '/news_items/add_news_items_to_basket',
    singleNewsItem: '/news_items/item',
    archiveNews: '/news_items/archive',
    convertToArticle: '/news_items/create_story',
    convertToExistingStory: '/news_items/convert_to_story',
    newsProviders: '/news_items/news_providers',
    downloadNews: '/news_items/download_items',
  },

  storiesPrepare: {
    publications: '/channels/allowed_channels',
    sections: '/sections/allowed_sections',
    subsections: '/sections/channel_sections',
    statuses: '/story_statuses/allowed_story_statuses',
    users: '/stories/story_assigned_to_users',
    articleFlags: '/story_flags',
    allowedAuthors: '/authors/channel_authors',
    getStoryFlag: '/story_flags',
    storyExternalLink: '/stories/story_external_related_link_data',
    addStoryExternalLink: '/stories/add_story_external_related_link',
    addStoryInternalLink: '/stories/set_story_internal_related_link',
    getRelatedStories: '/stories/story_cms_related_stories',
    deleteRelatedStories: '/stories/cms_related_story',
    reorderRelatedStories: '/stories/reorder_story_cms_related_stories',
    storyMultiSections: '/stories/story_multi_sections',
  },
  DigitalBuilder: {
    getPages: '/page_builder/pages',
    addPage: '/page_builder/save_new_page',
    reorderPages: '/page_builder/reorder_pages',
    getPagetypes: '/page_builder/page_types',
    getPageData: '/page_builder/page_data',
    getChannels: '/channels/allowed_channels',
    getCommons: '/page_builder/commons',
    getCommonsData: '/page_builder/common_data',
    addCommonsdata: '/page_builder/save_common_data',
    getChannelGlobalSettings: '/page_builder/global_settings',
    getComponents: '/page_builder/components',
    getComponentData: '/page_builder/component_edit_data',
    getTemplateComponents: '/page_builder/template_components',
    cloneTemplateComponent: '/page_builder/clone_template_component',
    updateComponent: '/page_builder/update_component',
    addComponent: '/page_builder/save_new_component',
    getPageLayoutDirections: '/page_builder/page_layout_directions',
    getNewsletterTypes: '/page_builder/page_newsletter_types',
    getAvailableRelatedSections: '/page_builder/page_available_sections',
    getAvailableRelatedSubsections: '/page_builder/page_available_subsections',
    updatePage: '/page_builder/update_page',
    getPageWidgets: '/page_builder/widgets',
    updateWidgetsLayout: '/page_builder/update_widgets_layout',
    getGlobalSettingFields: '/page_builder/global_settings_item_fields',
    getChannelRouting: '/page_builder/channel_routing',
    updateChannelRouting: '/page_builder/save_channel_routing',
    deletePage: '/page_builder/delete_page',
    duplicatePage: '/page_builder/duplicate_page',
    getElementTypes: '/page_builder/widget_element_types',
    updateGlobalSetting: '/page_builder/save_global_settings',
    duplicateWidget: '/page_builder/duplicate_widget',
    deleteWidget: '/page_builder/delete_widget',
    getWidgetLinkAvailablePages: '/page_builder/widget_link_available_pages',
    saveWidget: '/page_builder/save_widget',
    getWidget: '/page_builder/widget_edit_data',
    getAuthors: '/page_builder/page_available_authors',
    getMenu: '/page_builder/page_available_menus',
    getWidgetNewsData: '/page_builder/widget_latest_news_data',
    searchStaticWidgetStories: '/page_builder/search_static_widgets_stories',
    getPageStaticWidgetStories: '/page_builder/static_stories_widgets_data',
    saveStaticStories: '/page_builder/save_static_stories_widgets_data',
    componentRevisions: '/page_builder/component_revisions',
    getSubsectionChild: '/page_builder/page_available_child_subsections',
    getMenuData: '/page_builder/menu_data',
    getPageNavigationSections: '/page_builder/page_navigation_sections',
    manageGlobalFiles: (channelId) =>
      `/api/page_builder/manage_global_files/${channelId}`,
    convertToLaravelBable: '/page_builder/convert_to_laravel_bable',

    // file manager
    getFileManagerData: '/page_builder/file_manager/list',
    createDirectory: '/page_builder/file_manager/create_directory',
    deleteFile: '/page_builder/file_manager/delete',
    renameFile: '/page_builder/file_manager/rename',
    uploadFile: '/page_builder/file_manager/upload',
  },
  analytics: {
    analyticsData: '/menu/analytics_data',
    statisticsData: '/menu/statistics_data',
  },
  reports: {
    reports: '/reports',
    authorsDetails: '/reports/authors_details',
    authorsEfficiency: '/reports/authors_efficiency',
    authorsProductivity: '/reports/authors_productivity',
    quizzesReports: '/reports/quizzes_efficiency',
    archiveNewsReport: '/reports/archive_news_report',
    channels: '/channels/allowed_channels',
    sections: '/sections/allowed_sections',
    statuses: '/story_statuses/allowed_story_statuses',
  },

  socialSharing: {
    getSocialSharing: '/stories/social_sharing',
    getArticleNote: '/stories/create_social_sharing_note',
    sharedTimeline: '/stories/social_timeline',
  },

  about: {
    about: '/plugins/urls',
  },

  PublishWindow: {
    getPageLibraries: '/page_libraries',
    deletePageLibrary: '/page_libraries/delete',
  },

  pageManagement: {
    getPageManagement: '/page_management/plan_pages',
  },

  print: {
    getAdsCategoriesList: '/ads/categories',
    getAdsSearchList: '/ads/search',
    getAdsClientList: '/ads/clients',
  },

  templates: {
    uploadTemplate: '/templates/upload',
    assignTemplate: '/templates/assign',
    templateTypes: '/templates/types',
    getTemplates: '/templates',
  },

  pageTracker: {
    getPageTracker: '/page_tracker/page_monitoring_archive',
  },

  cmsDashboard: {
    getCmsServerList: '/cms_module/server_list',
    getCmsDashboard: '/cms_module/dashboard',
  },
  event: {
    createArticleEvent: '/events/create_article_event',
    updateArticleEvent: '/events/update_article_event',
    linkArticleToEvent: '/events/link_article_to_event',
    uploadEventImage: '/events/upload_event_image',
    getEventMedia: '/events/event_media',
  },

  videoStream: {
    getVideoStreamDetails: '/video_stream/video_stream',
    getVideoDailyMotionList: '/vod_manager/channels',
    getFoldersList: '/vod_manager/folders',
    getVideoStreamData: '/vod_manager',
    getVideoStreamEditData: '/vod_manager/show',
    deleteVideoStream: '/vod_manager/delete',
    uploadDailyMotion: '/vod_manager/store',
    updateDailyMotion: '/vod_manager/update',
    getAccountInfo: '/vod_manager/account_info',
    getProviderUiConfig: '/vod_manager/provider_ui_config',
  },

  filters: {
    getStoryFilters: '/filters/story_filters',
    getNewsFilters: '/filters/news_filters_list',
  },

  adHosts: {
    getAdHosts: '/ad_hosts/list',
  },

  pageStatuses: {
    getPageStatuses: '/page_statuses/allowed_list',
  },
};
