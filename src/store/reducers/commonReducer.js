const initialState = {
  navigation: {
    // key: '',
    items: [],
  },
  key: '',
  navigationStory: {
    items: [],
  },
  quickLinks: {},
  activeIds: {},
  selectedFilter: '',
  adsVisible: false,
};

const commonReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SAVE_NAVIGATION':
      if (
        state.key !== action.payload?.key ||
        state.navigation.items !== action.payload?.items
      ) {
        return {
          ...state,
          navigation: action.payload,
          key: action.payload.key,
        };
      } else {
        return state;
      };
    case 'SAVE_NAVIGATION_STORY':
      return {
        ...state,
        navigationStory: action.payload,
        key: action.payload.key,
      };
    case 'CHANGE_NAVIGATION':
      return {
        ...state,
        key: action.payload,
      };
    case 'SAVE_ACTIVE_ID':
      return {
        ...state,
        activeIds: {
          ...state.activeIds,
          ...action.payload,
        },
      };
    case 'SAVE_QUICK_LINKS':
      return {
        ...state,
        quickLinks: action.payload,
      };
    case 'OPEN_SELECTED_FILTER':
      return {
        ...state,
        selectedFilter: action.payload,
      };
    case 'SET_ADS_VISIBLE':
      return {
        ...state,
        adsVisible: action.payload,
      };
    default:
      return state;
  }
};

export default commonReducer;
