import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';

export const saveFilters = (filters) => ({
  type: 'SAVE_FILTERS',
  payload: filters,
});
export const saveDrawerFilters = (filters) => ({
  type: 'SAVE_DRAWER_FILTERS',
  payload: filters,
});

export const setFilters = (filters) => ({
  type: 'SET_FILTERS',
  payload: filters,
});

export const setMediaFilters = (filters) => ({
  type: 'SET_MEDIA_FILTERS',
  payload: filters,
});

export const setPagination = (pagination) => ({
  type: 'SET_PAGINATION',
  payload: pagination,
});

export const setStatusOptions = (statusOptions) => ({
  type: 'SET_STATUS_OPTIONS',
  payload: statusOptions,
});

export const setMediaStatusOptions = (mediaStatusOptions) => ({
  type: 'SET_MEDIA_STATUS_OPTIONS',
  payload: mediaStatusOptions,
});

export const setFilterContent = (data) => ({
  type: 'SET_FILTER_CONTENT',
  payload: data,
});

export const setFilterContentError = (error) => ({
  type: 'SET_FILTER_CONTENT_ERROR',
  payload: error,
});

export const saveSelectedFilter = (filter) => ({
  type: 'SAVE_SELECTED_FILTER',
  payload: filter,
});

export const setMediaBuilder = (data) => ({
  type: 'SET_MEDIA_BUILDER',
  payload: data,
});

export const setEditManageStoriesFilters  = (data) => ({
  type: 'SET_EDIT_MANAGE_STORIES_FILTERS',
  payload: data,
});

export const fetchStoriesFilters = () => ({
  type: 'FETCH_STORIES_FILTERS',
});

export const fetchStoriesFiltersThunk = () => async (dispatch) => {
  try {
    const response = await getApiCall(endPoints.stories.storiesFilter);
    if (response?.data) {
      dispatch({
        type: 'SET_STORIES_FILTERS',
        payload: response.data,
      });
    }
  } catch (error) {
    console.error('Error fetching stories filters:', error);
  }
};