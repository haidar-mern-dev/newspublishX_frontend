import { 
  fetchQuizzesReports, 
  getReportChannels,
  getReportSections,
  getReportStatuses
} from '../../api/reports';

// Action types
export const SET_QUIZZES_REPORTS_FILTER = 'SET_QUIZZES_REPORTS_FILTER';
export const RESET_QUIZZES_REPORTS_FILTER = 'RESET_QUIZZES_REPORTS_FILTER';
export const RESET_ALL_QUIZZES_REPORTS_FILTERS = 'RESET_ALL_QUIZZES_REPORTS_FILTERS';
export const SET_QUIZZES_REPORTS_DATA = 'SET_QUIZZES_REPORTS_DATA';
export const SET_QUIZZES_REPORTS_LOADING = 'SET_QUIZZES_REPORTS_LOADING';
export const SET_QUIZZES_REPORTS_ERROR = 'SET_QUIZZES_REPORTS_ERROR';
export const SET_QUIZZES_REPORTS_CHANNELS = 'SET_QUIZZES_REPORTS_CHANNELS';
export const SET_QUIZZES_REPORTS_SECTIONS = 'SET_QUIZZES_REPORTS_SECTIONS';
export const SET_QUIZZES_REPORTS_STATUSES = 'SET_QUIZZES_REPORTS_STATUSES';

// Action creators
export const setQuizzesReportsFilter = (filterType, value) => ({
  type: SET_QUIZZES_REPORTS_FILTER,
  payload: {
    filterType,
    value,
  },
});

export const resetQuizzesReportsFilter = (filterType) => ({
  type: RESET_QUIZZES_REPORTS_FILTER,
  payload: {
    filterType,
  },
});

export const resetAllQuizzesReportsFilters = () => ({
  type: RESET_ALL_QUIZZES_REPORTS_FILTERS,
});

export const setQuizzesReportsData = (data) => ({
  type: SET_QUIZZES_REPORTS_DATA,
  payload: data,
});

export const setQuizzesReportsLoading = (isLoading) => ({
  type: SET_QUIZZES_REPORTS_LOADING,
  payload: isLoading,
});

export const setQuizzesReportsError = (error) => ({
  type: SET_QUIZZES_REPORTS_ERROR,
  payload: error,
});

export const setQuizzesReportsChannels = (channels) => ({
  type: SET_QUIZZES_REPORTS_CHANNELS,
  payload: channels,
});

export const setQuizzesReportsSections = (sections) => ({
  type: SET_QUIZZES_REPORTS_SECTIONS,
  payload: sections,
});

export const setQuizzesReportsStatuses = (statuses) => ({
  type: SET_QUIZZES_REPORTS_STATUSES,
  payload: statuses,
});

// Async action creators (thunks)
export const fetchQuizzesReportsData = (filters) => async (dispatch) => {
  try {
    dispatch(setQuizzesReportsLoading(true));
    const response = await fetchQuizzesReports(filters);
    
    if (response.success) {
      dispatch(setQuizzesReportsData(response.data));
    } else {
      dispatch(setQuizzesReportsError(response.message || 'Failed to fetch reports data'));
    }
  } catch (error) {
    dispatch(setQuizzesReportsError(error.message || 'An unexpected error occurred'));
  } finally {
    dispatch(setQuizzesReportsLoading(false));
  }
};

export const fetchQuizzesReportsChannelsData = () => async (dispatch) => {
  try {
    const response = await getReportChannels();
    
    if (response.success) {
      const formattedChannels = response.data.map(channel => ({
        value: channel.PUB_ID || channel.id,
        label: channel.PUB_NAME || channel.name,
      }));
      dispatch(setQuizzesReportsChannels(formattedChannels));
    }
  } catch (error) {
    console.error('Error fetching channels:', error);
  }
};

export const fetchQuizzesReportsSectionsData = (channelId) => async (dispatch) => {
  try {
    const response = await getReportSections({ channel_id: [channelId] });
    
    if (response.success) {
      const formattedSections = response.data.map(section => ({
        value: section.SEC_ID || section.id,
        label: section.SEC_NAME || section.name,
      }));
      dispatch(setQuizzesReportsSections(formattedSections));
    }
  } catch (error) {
    console.error('Error fetching sections:', error);
  }
};

export const fetchQuizzesReportsStatusesData = () => async (dispatch) => {
  try {
    const response = await getReportStatuses();
    
    if (response.success) {
      const formattedStatuses = response.data.map(status => ({
        value: status.STA_ID || status.id,
        label: status.STA_NAME || status.name,
      }));
      dispatch(setQuizzesReportsStatuses(formattedStatuses));
    }
  } catch (error) {
    console.error('Error fetching statuses:', error);
  }
};

// Combined action to load all filter options
export const loadQuizzesReportsFilterOptions = () => async (dispatch) => {
  dispatch(fetchQuizzesReportsChannelsData());
  dispatch(fetchQuizzesReportsStatusesData());
};