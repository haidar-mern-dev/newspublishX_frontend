export const SET_FILTER_VALUE = 'SET_FILTER_VALUE';
export const RESET_FILTER = 'RESET_FILTER';
export const RESET_ALL_FILTERS = 'RESET_ALL_FILTERS';
export const ADD_FILTER_CHIP = 'ADD_FILTER_CHIP';
export const REMOVE_FILTER_CHIP = 'REMOVE_FILTER_CHIP';

export const setFilterValue = (filterCategory, filterType, value) => ({
  type: SET_FILTER_VALUE,
  payload: {
    filterCategory,
    filterType,
    value,
  },
});

export const resetFilter = (filterCategory, filterType) => ({
  type: RESET_FILTER,
  payload: {
    filterCategory,
    filterType,
  },
});

export const resetAllFilters = () => ({
  type: RESET_ALL_FILTERS,
});

export const addFilterChip = (filterChip) => ({
  type: ADD_FILTER_CHIP,
  payload: filterChip,
});

export const removeFilterChip = (id) => ({
  type: REMOVE_FILTER_CHIP,
  payload: id,
});

export const REMOVE_MULTIPLE_FILTER_CHIPS = 'REMOVE_MULTIPLE_FILTER_CHIPS';

export const removeMultipleFilterChips = (ids) => ({
  type: REMOVE_MULTIPLE_FILTER_CHIPS,
  payload: ids,
}); 