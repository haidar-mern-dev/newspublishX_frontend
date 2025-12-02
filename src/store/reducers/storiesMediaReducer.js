const initialState = {
  filters: {},
  drawerFilters: [],
  statusOptions: [],
  mediaStatusOptions: [],
  filterContent: [],
  error: null,
  currentPage: 1,
  itemsPerPage: 30,
  mediaBuilder: [],
  editManageStoriesFilters: null,
  storiesFilters: [],
};

// Helper function to serialize date values in filters
const serializeDateInFilters = (filters) => {
  if (!filters) return filters;
  
  const serialized = { ...filters };
  
  // Handle various date fields that might be Date objects
  if (serialized.date instanceof Date) {
    serialized.date = serialized.date.toISOString().split('T')[0];
  }
  if (serialized.issue_date instanceof Date) {
    serialized.issue_date = serialized.issue_date.toISOString().split('T')[0];
  }
  if (serialized.from_date instanceof Date) {
    serialized.from_date = serialized.from_date.toISOString().split('T')[0];
  }
  if (serialized.to_date instanceof Date) {
    serialized.to_date = serialized.to_date.toISOString().split('T')[0];
  }
  
  return serialized;
};

const storiesMediaReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SAVE_FILTERS':
      return {
        ...state,
        filters: serializeDateInFilters(action.payload),
      };
    case 'SAVE_DRAWER_FILTERS':
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      return {
        ...state,
        drawerFilters: serializeDateInFilters(action.payload),
      };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: serializeDateInFilters(action.payload),
      };
    case 'SET_PAGINATION':
      return {
        ...state,
        currentPage: action.payload,
      };
    case 'SET_STATUS_OPTIONS':
      return {
        ...state,
        statusOptions: action.payload,
      };
    case 'SET_MEDIA_STATUS_OPTIONS':
      return {
        ...state,
        mediaStatusOptions: action.payload,
      };
    case 'SET_MEDIA_FILTERS':
      return {
        ...state,
        mediaFilters: serializeDateInFilters(action.payload),
      };
    case 'SET_FILTER_CONTENT':
      return {
        ...state,
        filterContent: action.payload,
        error: null,
      };
    case 'SET_FILTER_CONTENT_ERROR':
      return {
        ...state,
        error: action.payload,
      };
    case 'SAVE_SELECTED_FILTER':
      return {
        ...state,
        NewFilter: action.payload,
      };
    case 'SET_MEDIA_BUILDER':
      return {
        ...state,
        mediaBuilder: action.payload,
      };
    case 'SET_EDIT_MANAGE_STORIES_FILTERS':
      return {
        ...state,
        editManageStoriesFilters: action.payload,
      };

    case 'SET_STORIES_FILTERS':
      return {
        ...state,
        storiesFilters: action.payload,
      };

    default:
      return state;
  }
};

export default storiesMediaReducer;
