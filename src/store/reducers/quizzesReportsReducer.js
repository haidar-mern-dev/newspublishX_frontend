import {
  SET_QUIZZES_REPORTS_FILTER,
  RESET_QUIZZES_REPORTS_FILTER,
  RESET_ALL_QUIZZES_REPORTS_FILTERS,
  SET_QUIZZES_REPORTS_DATA,
  SET_QUIZZES_REPORTS_LOADING,
  SET_QUIZZES_REPORTS_ERROR,
  SET_QUIZZES_REPORTS_CHANNELS,
  SET_QUIZZES_REPORTS_SECTIONS,
  SET_QUIZZES_REPORTS_STATUSES,
} from '../actions/quizzesReportsActions';

const initialState = {
  // Data
  data: [],
  loading: false,
  error: null,
  
  // Filter options
  channels: [],
  sections: [],
  statuses: [],
  
  // Applied filters
  filters: {
    channel: null,
    section: null,
    status: null,
    search: '',
    startDate: null,
    endDate: null,
  }
};

const quizzesReportsReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_QUIZZES_REPORTS_FILTER:
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.filterType]: action.payload.value,
        },
      };
      
    case RESET_QUIZZES_REPORTS_FILTER:
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.filterType]: initialState.filters[action.payload.filterType],
        },
      };
      
    case RESET_ALL_QUIZZES_REPORTS_FILTERS:
      return {
        ...state,
        filters: { ...initialState.filters },
      };
      
    case SET_QUIZZES_REPORTS_DATA:
      return {
        ...state,
        data: action.payload,
      };
      
    case SET_QUIZZES_REPORTS_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
      
    case SET_QUIZZES_REPORTS_ERROR:
      return {
        ...state,
        error: action.payload,
      };
      
    case SET_QUIZZES_REPORTS_CHANNELS:
      return {
        ...state,
        channels: action.payload,
      };
      
    case SET_QUIZZES_REPORTS_SECTIONS:
      return {
        ...state,
        sections: action.payload,
      };
      
    case SET_QUIZZES_REPORTS_STATUSES:
      return {
        ...state,
        statuses: action.payload,
      };
      
    default:
      return state;
  }
};

export default quizzesReportsReducer;
