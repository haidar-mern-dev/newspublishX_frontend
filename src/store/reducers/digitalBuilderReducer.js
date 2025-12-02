// import { isVisible } from 'ckeditor5';

const initialState = {
  currentPrimaryPanelTab: 'pages',
  currentInnerPageTab: 'render',
  currentInnerPageTabExtraParams: '',
  editingDisabled: false,
  isSavingComponentData: false,
  selectedSection: null,
  selectedComponentCategory: null,
  popupPreviewComponent: null,
  popupPreviewComponentCacheIndex: parseInt(new Date().getTime() / 1000),
  pageHasStaticArticlesWidgets: false,
  displayPreviewExtrasIframe: false,
  publicDataUrl: '',
  importDataUrl: '',
  publications: [],
  pages: [],
  sections: [],
  components: [],
  templateComponents: [],
  componentCategories: [],
  pageProperties: [],
  commons: [],
  globalSettings: {},
  previewsPath: null,
  previewSize: 'desktop',
  editingPublication: {
    publication: null,
  },
  editingPage: {
    previousPage: null,
    page: null,
    basic: {},
    basicData: {},
    shown: false,
    isLoading: true,
  },
  editingComponent: {
    component: null,
    basic: null,
  },
  editingWidget: {
    widget: null,
    basic: null,
    data: {},
  },
  duplicatingPage: {
    page: null,
    newPage: null,
  },
  previewComponent: null,
  editingCommon: {
    common: null,
  },
  editingGlobalSettings: {
    item: null,
    category: null,
    data: {},
    files: {},
    isLoading: true,
  },
  newPage: { title: '', type: '' },
  newComponent: {},
  routing: {
    data: [],
    loading: false,
    showSuccessMessage: false,
  },
  docs: {
    activeTab: 'components',
  },
  showPageLayout: false,
  componentsVisibility: {
    topBar: { isVisible: true, data: {} },
    leftBar: { isVisible: true, data: {} },
    iFrame: { isVisible: true, data: {} },
    pageLayout: { isVisible: false, data: {} },
    editWidget: { isVisible: false, data: {} },
    addComponentToWidget: { isVisible: false, data: {} },
    addMenu: { isVisible: false, data: {} },
    staticArticles: { isVisible: false, data: {} },
  },
  selectedStories: [],
};

const digitalBuilderReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SAVE_STATE':
      return {
        ...state,
        ...action.payload,
      };
    case 'SET_EDITING_COMPONENT':
      return {
        ...state,
        editingComponent: action.payload,
      };
    case 'SET_SELECTED_CHANNEL':
      return {
        ...state,
        editingPublication: {
          ...state.editingPublication,
          publication: action.payload,
        },
      };
    case 'SET_CHANNELS':
      return {
        ...state,
        channels: action.payload,
      };
    case 'SET_SELECTED_PAGE':
      return {
        ...state,
        selectedPage: action.payload,
      };
    case 'SET_SHOW_PAGE_LAYOUT':
      return {
        ...state,
        showPageLayout: action.payload,
      };
    case 'SET_COMPONENT_VISIBILITY':
      return {
        ...state,
        componentsVisibility: {
          ...state.componentsVisibility,
          [action.payload.componentId]: {
            ...state.componentsVisibility[action.payload.componentId],
            isVisible: action.payload.isVisible,
          },
        },
      };

    case 'SET_COMPONENT_DATA':
      return {
        ...state,
        componentsVisibility: {
          ...state.componentsVisibility,
          [action.payload.componentId]: {
            ...state.componentsVisibility[action.payload.componentId],
            data: action.payload.data,
          },
        },
      };
    case 'SET_MULTIPLE_COMPONENT_VISIBILITIES':
      return {
        ...state,
        componentsVisibility: {
          ...state.componentsVisibility,
          ...action.payload,
        },
      };
    case 'SET_SELECTED_STORIES':
      return {
        ...state,
        selectedStories: action.payload,
      };
    default:
      return state;
  }
};

export default digitalBuilderReducer;
