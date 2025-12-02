const initialState = {
  dropdownData: {
    channels: [],
    channelsType: [],
    allowedCMSChannel: [],
    sections: [],
    sectionByChannelId: [],
    statuses: [],
    authors: [],
    pageNumbers: [],
    mediaStatuses: [],
    storyTemplateList: [],
    storyFlag: [],
    storyTypes: [],
    relatedStories: [],
    users: [],
    logs: [],
    userLogList: [],
    roles: [],
    countries: [],
    adminChannelsList: [],
    adminOrganizationalList: [],
    pageStatus: [],
    adStatus: [],
    taskStatus: [],
    userGroup: [],
    adminNewsFilters: [],
    newsStatus: [],
    articleFlags: [],
    articleStatus: [],
    categoriesStatus: [],
    imageStatus: [],
    categoriesLinkTo: [],
    categoriesChannelType: [],
    categoriesTypes: [],
    newsFilter: [],
    language: [],
    macrosList: [],
    macrosPresetList: [],
    reTouchImages: [],
    nPressXTPresetList: [],
    editionList: [],
    documentSizePresetList: [],
    apiList: [],
    adHostList: [],
    homePage: [],
    pageEditorPermissionList: [],
    allowedFilters: [],
    allowedUserFilters: [],
    userChannelNumber: [],
    providers: [],
    creatorOptions: [],
    aiStylebooksList: [],
  },
  dropdownDataNonAdmin: {
    // default_publication_id default_article_status_id 
    channels: [],
    sections: [],
    subSections: [],
    articleStatus: [],
    articlesFlag: [],
    filters: [],
    newsFilters: [],
    webChannels: [], // same as channel in profile edit ?? check
    allowedHomePageList: [],
    adHosts: [],
    allowedMediaStatuses: [],
    pageStatuses: [],
  },
  loading: false,
};

const dropdownReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_DROPDOWN_DATA':
      return {
        ...state,
        dropdownData: action.payload,
      };

    case 'SET_DROPDOWN_LOADING':
      return {
        ...state,
        loading: action.payload,
      };

    case 'UPDATE_RELATED_STORIES':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          relatedStories: action.payload,
        },
      };

    case 'SET_USER_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          users: action.payload,
        },
      };

    case 'SET_LOG_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          logs: action.payload,
        },
      };

    case 'SET_USER_LOG_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          userLogList: action.payload,
        },
      };

    case 'SET_ROLES_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          roles: action.payload,
        },
      };

    case 'SET_ADMIN_CHANNELS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          adminChannelsList: action.payload,
        },
      };

    case 'SET_ADMIN_ORGANIZATION_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          adminOrganizationalList: action.payload,
        },
      };

    case 'SET_COUNTRIES_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          countries: action.payload,
        },
      };

    case 'SET_CHANNELS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          channels: action.payload || [],
        },
      };

    case 'SET_SECTION_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          sections: action.payload,
        },
      };
    case 'SET_AD_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          adStatus: action.payload,
        },
      };

    case 'SET_TASK_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          taskStatus: action.payload,
        },
      };

    case 'SET_PAGE_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          pageStatus: action.payload || [],
        },
      };

    case 'SET_USER_GROUP_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          userGroup: action.payload,
        },
      };

    case 'SET_NEWS_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          newsStatus: action.payload,
        },
      };

    case 'SET_ARTICLE_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          articleStatus: action.payload || [],
        },
      };

    case 'SET_CATEGORIES_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          categoriesStatus: action.payload || [],
        },
      };

    case 'SET_IMAGE_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          imageStatus: action.payload,
        },
      };

    case 'SET_CATEGORIES_LINK_TO_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          categoriesLinkTo: action.payload,
        },
      };

    case 'SET_CATEGORIES_CHANNEL_TYPE_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          categoriesChannelType: action.payload,
        },
      };

    case 'SET_CATEGORIES_TYPES_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          categoriesTypes: action.payload,
        },
      };

    case 'SET_NEWS_FILTER_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          newsFilter: action.payload,
        },
      };

    case 'SET_CHANNELS_TYPE':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          channelsType: action.payload || [],
        },
      };

    case 'SET_LANGUAGE':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          language: action.payload || [],
        },
      };

    case 'SET_MACROS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          macrosList: action.payload || [],
        },
      };

    case 'SET_MACROS_PRESET_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          macrosPresetList: action.payload || [],
        },
      };

    case 'SET_STORY_TEMPLATE_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          storyTemplateList: action.payload || [],
        },
      };

    case 'SET_RE_TOUCH_IMAGES':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          reTouchImages: action.payload || [],
        },
      };
    case 'SET_N_PRESS_PRESET_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          nPressXTPresetList: action.payload || [],
        },
      };
    case 'SET_EDITION_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          editionList: action.payload || [],
        },
      };
    case 'SET_DOCUMENT_SIZE_PRESET_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          documentSizePresetList: action.payload || [],
        },
      };
    case 'SET_AUTHORS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          authors: action.payload,
        },
      };

    case 'SET_STORY_STATUS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          statuses: action.payload,
        },
      };
    case 'SET_API_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          apiList: action.payload,
        },
      };

    case 'SET_SECTION_BY_CHANNEL_ID_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          sectionByChannelId: action.payload,
        },
      };

    case 'SET_ARTICLE_FLAGS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          articleFlags: action.payload,
        },
      };

    case 'SET_AD_HOST_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          adHostList: action.payload,
        },
      }

    case 'SET_HOME_PAGE_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          homePage: action.payload,
        },
      }

    case 'SET_ALLOWED_CMS_CHANNEL_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          allowedCMSChannel: action.payload,
        },
      }

    case 'SET_ADMIN_NEWS_FILTER_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          adminNewsFilters: action.payload,
        },
      }

    case 'SET_PAGE_EDITOR_PERMISSION_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          pageEditorPermissionList: action.payload,
        },
      }

    case 'SET_ALLOWED_FILTER_USER_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          allowedUserFilters: action.payload,
        },
      }

    case 'SET_ALLOWED_FILTER_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          allowedFilters: action.payload,
        },
      }

    case 'SET_CREATOR_OPTIONS':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          creatorOptions: action.payload,
        },
      }

    case 'SET_USER_CHANNEL_NUMBER_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          userChannelNumber: action.payload,
        },
      }

    case 'SET_AI_STYLEBOOKS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          aiStylebooksList: action.payload,
        },
      }

    case 'SET_NON_ADMIN_CHANNEL_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          channels: action.payload,
        },
      };

    case 'SET_NON_ADMIN_SECTION_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          sections: action.payload,
        },
      };

    case 'SET_NON_ADMIN_SUB_SECTION_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          subSections: action.payload,
        },
      };

    case 'SET_NON_ADMIN_ARTICLE_STATUS_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          articleStatus: action.payload,
        },
      };

    case 'SET_NON_ADMIN_ARTICLE_FLAGS_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          articlesFlag: action.payload,
        },
      };

    case 'SET_NON_ADMIN_FILTER_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          filters: action.payload,
        },
      };

    case 'SET_NON_ADMIN_NEWS_FILTER_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          newsFilters: action.payload,
        },
      };

    case 'SET_NON_ADMIN_ALLOWED_HOME_PAGE_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          allowedHomePageList: action.payload,
        },
      };

    case 'SET_NON_ADMIN_AD_HOSTS_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          adHosts: action.payload,
        },
      };

    case 'SET_NON_ADMIN_ALLOWED_MEDIA_STATUSES_LIST':
      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          allowedMediaStatuses: action.payload,
        },
      };

    case 'SET_NON_ADMIN_PAGE_STATUSES_LIST':

      return {
        ...state,
        dropdownDataNonAdmin: {
          ...state.dropdownDataNonAdmin,
          pageStatuses: action.payload,
        },
      };

    case 'SET_PROVIDERS_LIST':
      return {
        ...state,
        dropdownData: {
          ...state.dropdownData,
          providers: action.payload,
        },
      };

    default:
      return state;


  }
};


export default dropdownReducer;
