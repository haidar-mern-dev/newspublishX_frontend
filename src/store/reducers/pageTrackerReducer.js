import {
  PAGE_TRACKER_REQUEST,
  PAGE_TRACKER_SUCCESS,
  PAGE_TRACKER_FAILURE,
  SET_PAGE_TRACKER_FILTERS,
  RESET_PAGE_TRACKER_FILTERS,
  SET_PAGE_TRACKER_AI_TOGGLE,
  SET_PAGE_TRACKER_EXPANDED,
  SET_SELECTED_ARTICLE,
  CLEAR_SELECTED_ARTICLE,
} from '../actions/pageTrackerActions';


const initialState = {
  data: [],
  loading: false,
  error: null,
  
  // Filter state
  filters: {
    channel_id: { value: 11, label: 'Layoutprint' },
    issue_date: new Date().toISOString().split('T')[0],
    page_number: { value: 1, label: '1' },
  },
  
  // UI state
  aiToggle: false,
  expanded: false,
  
  // Selected article state
  selectedArticle: null,
  selectedPage: null,
  
  // Metadata
  lastUpdated: null,
};

// Helper function to serialize date values
const serializeDateInFilters = (filters) => {
  const serialized = { ...filters };
  if (serialized.issue_date instanceof Date) {
    serialized.issue_date = serialized.issue_date.toISOString().split('T')[0];
  }
  return serialized;
};

const pageTrackerReducer = (state = initialState, action) => {
  switch (action.type) {
    case PAGE_TRACKER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
      
    case PAGE_TRACKER_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        data: action.payload,
        lastUpdated: new Date().toISOString(),
      };
      
    case PAGE_TRACKER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        data: [],
      };
      
    case SET_PAGE_TRACKER_FILTERS:
      return {
        ...state,
        filters: serializeDateInFilters({
          ...state.filters,
          ...action.payload,
        }),
      };
      
    case RESET_PAGE_TRACKER_FILTERS:
      return {
        ...state,
        filters: {
          channel_id: { value: 11, label: 'Layoutprint' },
          issue_date: new Date().toISOString().split('T')[0],
          page_number: { value: 1, label: '1' },
        },
      };
      
    case SET_PAGE_TRACKER_AI_TOGGLE:
      return {
        ...state,
        aiToggle: action.payload,
      };
      
    case SET_PAGE_TRACKER_EXPANDED:
      return {
        ...state,
        expanded: action.payload,
      };
      
    case SET_SELECTED_ARTICLE:
      return {
        ...state,
        selectedArticle: action.payload.article,
        selectedPage: action.payload.page,
        aiToggle: true, // Auto-open the side drawer when article is selected
      };
      
    case CLEAR_SELECTED_ARTICLE:
      return {
        ...state,
        selectedArticle: null,
        selectedPage: null,
      };
      
    default:
      return state;
  }
};

export default pageTrackerReducer; 