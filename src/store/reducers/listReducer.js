const initialState = {
  activeFilterId: 0,
  listType: 'stories',
  header: {
    pageTitle: 'Stories',
    breadcrumbs: [],
  },
  subheader: {
    breadcrumbs: [],
  },
  hasAdvancedFilters: true,
  pageUrl: 'stories_list',
  openedSidePanel: true,
  infoModalOpen: false,
  refreshFilters: 0,
};

const listReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SWITCH_LIST_TYPE':
      return {
        ...state,
        activeFilterId: action.payload.id,
        listType: action.payload.type,
        header: {
          ...state.header,
          pageTitle:
            action.payload?.type?.charAt(0).toUpperCase() +
            action.payload?.type?.slice(1),
          breadcrumbs: action.payload.breadcrumbs,
        },
        subheader: {
          breadcrumbs: action.payload.breadcrumbs,
        },
        pageUrl: `${action.payload.type}_list`,
      };
    case 'SET_PAGE_TITLE':
      return {
        ...state,
        pageTitle: action.payload,
      };
    case 'SET_ADVANCED_FILTERS':
      return {
        ...state,
        hasAdvancedFilters: action.payload,
      };
    case 'SET_ACTIVE_FILTER_ID':
      return {
        ...state,
        activeFilterId: action.payload,
      };
    case 'TOGGLE_SIDE_PANEL':
      return {
        ...state,
        openedSidePanel: !state.openedSidePanel,
      };

    case 'OPEN_SIDE_PANEL':
      return {
        ...state,
        openedSidePanel: true,
      };

    case 'CLOSE_SIDE_PANEL':
      return {
        ...state,
        openedSidePanel: false,
      };
    case 'TOGGLE_INFO_MODAL':
      return {
        ...state,
        infoModalOpen: !state.infoModalOpen,
      };

    case 'CLOSE_INFO_MODAL':
      return {
        ...state,
        infoModalOpen: false,
      };
    case 'OPEN_INFO_MODAL':
      return {
        ...state,
        infoModalOpen: true,
      };
    case 'REFRESH_FILTERS':
      return {
        ...state,
        refreshFilters: state.refreshFilters + 1,
      };
    default:
      return state;
  }
};

export default listReducer;
