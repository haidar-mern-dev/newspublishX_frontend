import { useTranslation } from 'react-i18next';

/**
 * Content Management Utility
 * Provides easy access to organized content strings
 */

// Custom hook for content management
export const useContent = () => {
  const { t } = useTranslation();

  return {
    // Authentication content
    auth: {
      welcomeBack: () => t('auth:WELCOME_BACK'),
      enterCredentials: () => t('auth:ENTER_CREDENTIALS'),
      username: () => t('auth:USERNAME'),
      password: () => t('auth:PASSWORD'),
      forgotPassword: () => t('auth:FORGOT_PASSWORD'),
      login: () => t('auth:LOGIN'),
      or: () => t('auth:OR'),
      usernameRequired: () => t('auth:USERNAME_REQUIRED'),
      passwordRequired: () => t('auth:PASSWORD_REQUIRED'),
      passwordMinLength: () => t('auth:PASSWORD_MIN_LENGTH'),
      loginFailed: () => t('auth:LOGIN_FAILED'),
      googleLoginFailed: () => t('auth:GOOGLE_LOGIN_FAILED'),
      togglePasswordVisibility: () => t('auth:TOGGLE_PASSWORD_VISIBILITY'),
      twoFactorAuth: () => t('auth:TWO_FACTOR_AUTH'),
      resetPassword: () => t('auth:RESET_PASSWORD'),
      enterEmail: () => t('auth:ENTER_EMAIL'),
      sendResetLink: () => t('auth:SEND_RESET_LINK'),
      emailSent: () => t('auth:EMAIL_SENT'),
      invalidEmail: () => t('auth:INVALID_EMAIL'),
      backToLogin: () => t('auth:BACK_TO_LOGIN'),
      logout: () => t('auth:LOGOUT'),
    },

    // UI Elements content
    ui: {
      buttons: {
        save: () => t('ui:BUTTONS.SAVE'),
        cancel: () => t('ui:BUTTONS.CANCEL'),
        delete: () => t('ui:BUTTONS.DELETE'),
        edit: () => t('ui:BUTTONS.EDIT'),
        add: () => t('ui:BUTTONS.ADD'),
        create: () => t('ui:BUTTONS.CREATE'),
        update: () => t('ui:BUTTONS.UPDATE'),
        submit: () => t('ui:BUTTONS.SUBMIT'),
        close: () => t('ui:BUTTONS.CLOSE'),
        confirm: () => t('ui:BUTTONS.CONFIRM'),
        back: () => t('ui:BUTTONS.BACK'),
        next: () => t('ui:BUTTONS.NEXT'),
        previous: () => t('ui:BUTTONS.PREVIOUS'),
        search: () => t('ui:BUTTONS.SEARCH'),
        filter: () => t('ui:BUTTONS.FILTER'),
        reset: () => t('ui:BUTTONS.RESET'),
        refresh: () => t('ui:BUTTONS.REFRESH'),
        export: () => t('ui:BUTTONS.EXPORT'),
        import: () => t('ui:BUTTONS.IMPORT'),
        download: () => t('ui:BUTTONS.DOWNLOAD'),
        upload: () => t('ui:BUTTONS.UPLOAD'),
      },
      labels: {
        name: () => t('ui:LABELS.NAME'),
        title: () => t('ui:LABELS.TITLE'),
        description: () => t('ui:LABELS.DESCRIPTION'),
        status: () => t('ui:LABELS.STATUS'),
        date: () => t('ui:LABELS.DATE'),
        time: () => t('ui:LABELS.TIME'),
        email: () => t('ui:LABELS.EMAIL'),
        phone: () => t('ui:LABELS.PHONE'),
        address: () => t('ui:LABELS.ADDRESS'),
        category: () => t('ui:LABELS.CATEGORY'),
        type: () => t('ui:LABELS.TYPE'),
        selectOne: () => t('ui:LABELS.SELECT_ONE'),
        selectAll: () => t('ui:LABELS.SELECT_ALL'),
        noneSelected: () => t('ui:LABELS.NONE_SELECTED'),
        channel: () => t('ui:LABELS.CHANNEL'),
      },
      messages: {
        loading: () => t('ui:MESSAGES.LOADING'),
        saving: () => t('ui:MESSAGES.SAVING'),
        success: () => t('ui:MESSAGES.SUCCESS'),
        error: () => t('ui:MESSAGES.ERROR'),
        warning: () => t('ui:MESSAGES.WARNING'),
        info: () => t('ui:MESSAGES.INFO'),
        noData: () => t('ui:MESSAGES.NO_DATA'),
        noResults: () => t('ui:MESSAGES.NO_RESULTS'),
        confirmDelete: () => t('ui:MESSAGES.CONFIRM_DELETE'),
        unsavedChanges: () => t('ui:MESSAGES.UNSAVED_CHANGES'),
        operationSuccessful: () => t('ui:MESSAGES.OPERATION_SUCCESSFUL'),
        operationFailed: () => t('ui:MESSAGES.OPERATION_FAILED'),
      },
      placeholders: {
        search: () => t('ui:PLACEHOLDERS.SEARCH_PLACEHOLDER'),
        enterText: () => t('ui:PLACEHOLDERS.ENTER_TEXT'),
        selectOption: () => t('ui:PLACEHOLDERS.SELECT_OPTION'),
        chooseFile: () => t('ui:PLACEHOLDERS.CHOOSE_FILE'),
        enterEmail: () => t('ui:PLACEHOLDERS.ENTER_EMAIL'),
        enterPhone: () => t('ui:PLACEHOLDERS.ENTER_PHONE'),
      },
    },

    // Page-specific content
    pages: {
      pageManagement: {
        movePages: () => t('pages:PAGE_MANAGEMENT.MOVE_PAGES'),
        swapPages: () => t('pages:PAGE_MANAGEMENT.SWAP_PAGES'),
        mergePages: () => t('pages:PAGE_MANAGEMENT.MERGE_PAGES'),
        removePagesFromPlan: () => t('pages:PAGE_MANAGEMENT.REMOVE_PAGES_FROM_PLAN'),
        fromPage: () => t('pages:PAGE_MANAGEMENT.FROM_PAGE'),
        toPage: () => t('pages:PAGE_MANAGEMENT.TO_PAGE'),
        firstPageNumber: () => t('pages:PAGE_MANAGEMENT.FIRST_PAGE_NUMBER'),
        secondPageNumber: () => t('pages:PAGE_MANAGEMENT.SECOND_PAGE_NUMBER'),
        channel: () => t('pages:PAGE_MANAGEMENT.CHANNEL'),
        issueDate: () => t('pages:PAGE_MANAGEMENT.ISSUE_DATE'),
        atTheEndOfPlan: () => t('pages:PAGE_MANAGEMENT.AT_THE_END_OF_PLAN'),
        afterPageNumber: () => t('pages:PAGE_MANAGEMENT.AFTER_PAGE_NUMBER'),
      },
      media: {
        mediaList: () => t('pages:MEDIA.MEDIA_LIST'),
        noPagesFound: () => t('pages:MEDIA.NO_PAGES_FOUND'),
        createStory: () => t('pages:MEDIA.CREATE_STORY'),
      },
      news: {
        newsManagement: () => t('pages:NEWS.NEWS_MANAGEMENT'),
        createNews: () => t('pages:NEWS.CREATE_NEWS'),
        editNews: () => t('pages:NEWS.EDIT_NEWS'),
        newsList: () => t('pages:NEWS.NEWS_LIST'),
        newsBaskets: () => t('pages:NEWS.NEWS_BASKETS'),
      },
      stories: {
        storiesManagement: () => t('pages:STORIES.STORIES_MANAGEMENT'),
        createStory: () => t('pages:STORIES.CREATE_STORY'),
        editStory: () => t('pages:STORIES.EDIT_STORY'),
        storyList: () => t('pages:STORIES.STORY_LIST'),
        storyFilters: () => t('pages:STORIES.STORY_FILTERS'),
        story: () => t('pages:STORIES.STORY'),
        headline: () => t('pages:STORIES.HEADLINE'),
        date: () => t('pages:STORIES.DATE'),
        actions: () => t('pages:STORIES.ACTIONS'),
        linkArticle: () => t('pages:STORIES.LINK_ARTICLE'),
        unlinkArticle: () => t('pages:STORIES.UNLINK_ARTICLE'),
        edit: () => t('pages:STORIES.EDIT'),
        notCheckedOut: () => t('pages:STORIES.NOT_CHECKED_OUT'),
        checkedOut: () => t('pages:STORIES.CHECKED_OUT'),
        checkedOutBy: () => t('pages:STORIES.CHECKED_OUT_BY'),
        editedBy: () => t('pages:STORIES.EDITED_BY'),
        selectedStoriesStored: () => t('pages:STORIES.SELECTED_STORIES_STORED'),
      },
      dashboard: {
        dashboard: () => t('pages:DASHBOARD.DASHBOARD'),
        cmsDashboard: () => t('pages:DASHBOARD.CMS_DASHBOARD'),
        mainList: () => t('pages:DASHBOARD.MAIN_LIST'),
        welcomeMessage: () => t('pages:DASHBOARD.WELCOME_MESSAGE'),
      },
      user: {
        userManagement: () => t('pages:USER.USER_MANAGEMENT'),
        editProfile: () => t('pages:USER.EDIT_PROFILE'),
        userSettings: () => t('pages:USER.USER_SETTINGS'),
        changePassword: () => t('pages:USER.CHANGE_PASSWORD'),
      },
      admin: {
        adminPanel: () => t('pages:ADMIN.ADMIN_PANEL'),
        systemSettings: () => t('pages:ADMIN.SYSTEM_SETTINGS'),
        userRoles: () => t('pages:ADMIN.USER_ROLES'),
        permissions: () => t('pages:ADMIN.PERMISSIONS'),
      },
    },

    // Legacy common content (for backward compatibility)
    common: {
      welcome: () => t('common:WELCOME'),
      login: () => t('common:LOGIN'),
      logout: () => t('common:LOGOUT'),
      language: () => t('common:LANGUAGE'),
      editProfile: () => t('common:EDIT_PROFILE'),
      createStory: () => t('common:CREATE_STORY'),
    },
  };
};

/**
 * Direct content access utility (without hooks)
 * Use this in non-component contexts
 */
export const getContent = (t) => ({
  auth: {
    welcomeBack: t('auth:WELCOME_BACK'),
    enterCredentials: t('auth:ENTER_CREDENTIALS'),
    username: t('auth:USERNAME'),
    password: t('auth:PASSWORD'),
    forgotPassword: t('auth:FORGOT_PASSWORD'),
    login: t('auth:LOGIN'),
    or: t('auth:OR'),
    usernameRequired: t('auth:USERNAME_REQUIRED'),
    passwordRequired: t('auth:PASSWORD_REQUIRED'),
    passwordMinLength: t('auth:PASSWORD_MIN_LENGTH'),
    loginFailed: t('auth:LOGIN_FAILED'),
    googleLoginFailed: t('auth:GOOGLE_LOGIN_FAILED'),
    togglePasswordVisibility: t('auth:TOGGLE_PASSWORD_VISIBILITY'),
  },
  ui: {
    buttons: {
      save: t('ui:BUTTONS.SAVE'),
      cancel: t('ui:BUTTONS.CANCEL'),
      delete: t('ui:BUTTONS.DELETE'),
      edit: t('ui:BUTTONS.EDIT'),
      add: t('ui:BUTTONS.ADD'),
      create: t('ui:BUTTONS.CREATE'),
      update: t('ui:BUTTONS.UPDATE'),
      submit: t('ui:BUTTONS.SUBMIT'),
    },
    labels: {
      selectOne: t('ui:LABELS.SELECT_ONE'),
      name: t('ui:LABELS.NAME'),
      title: t('ui:LABELS.TITLE'),
      description: t('ui:LABELS.DESCRIPTION'),
    },
    messages: {
      loading: t('ui:MESSAGES.LOADING'),
      success: t('ui:MESSAGES.SUCCESS'),
      error: t('ui:MESSAGES.ERROR'),
      noResults: t('ui:MESSAGES.NO_RESULTS'),
    },
  },
});

export default useContent; 