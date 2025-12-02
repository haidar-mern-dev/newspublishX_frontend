import {
  SET_FILTER_VALUE,
  RESET_FILTER,
  RESET_ALL_FILTERS,
  ADD_FILTER_CHIP,
  REMOVE_FILTER_CHIP,
  REMOVE_MULTIPLE_FILTER_CHIPS,
} from '../actions/filtersActions';

const serializeValue = (value) => {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (Array.isArray(value)) {
    return value.map(serializeValue);
  }

  if (typeof value === 'object' && value !== null) {
    const serialized = {};
    for (const key in value) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        serialized[key] = serializeValue(value[key]);
      }
    }
    return serialized;
  }

  return value;
};

const initialState = {
  filterValues: {
    stories: {},
    media: {},
    news: {},
  },
  selectedFilterChips: [],
};

const filtersReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER_VALUE: {
      const { filterCategory, filterType, value } = action.payload;

      console.log(value, "value 123 xxx");
      const serializedValue = serializeValue(value);

      if (filterType === 'selectedAuthor' || filterType === 'selectedRole') {
        return {
          ...state,
          filterValues: {
            ...state.filterValues,
            [filterCategory]: {
              ...state.filterValues[filterCategory],
              [filterType]: Array.isArray(serializedValue)
                ? serializedValue
                : [],
            },
          },
        };
      }

      console.log({
        ...state,
        filterValues: {
          ...state.filterValues,
          [filterCategory]: {
            ...state.filterValues[filterCategory],
            [filterType]: serializedValue,
          },
        },
      }, "return 123 xxx");

      return {
        ...state,
        filterValues: {
          ...state.filterValues,
          [filterCategory]: {
            ...state.filterValues[filterCategory],
            [filterType]: serializedValue,
          },
        },
      };
    }

    case RESET_FILTER: {
      const { filterCategory, filterType } = action.payload;
      const newFilterValues = { ...state.filterValues };

      // If the filter category exists, remove the specific filter type
      if (newFilterValues[filterCategory]) {
        const categoryFilters = { ...newFilterValues[filterCategory] };
        delete categoryFilters[filterType];

        // If no filters left in this category, remove the category entirely
        if (Object.keys(categoryFilters).length === 0) {
          delete newFilterValues[filterCategory];
        } else {
          newFilterValues[filterCategory] = categoryFilters;
        }
      }

      return {
        ...state,
        filterValues: newFilterValues,
        selectedFilterChips: state.selectedFilterChips.filter(
          (chip) =>
            !(
              chip.category === filterCategory &&
              chip.type === filterType
            )
        ),
      };
    }

    case RESET_ALL_FILTERS:
      return {
        ...initialState,
      };

    case ADD_FILTER_CHIP: {
      const filteredChips = state.selectedFilterChips.filter(
        (chip) =>
          !(
            chip.category === action.payload.category &&
            chip.type === action.payload.type
          )
      );

      const serializedChip = {
        ...action.payload,
        value: serializeValue(action.payload.value),
      };

      return {
        ...state,
        selectedFilterChips: [...filteredChips, serializedChip],
      };
    }

    case REMOVE_FILTER_CHIP:
      return {
        ...state,
        selectedFilterChips: state.selectedFilterChips.filter(
          (chip) => chip.id !== action.payload
        ),
      };

    case REMOVE_MULTIPLE_FILTER_CHIPS:
      return {
        ...state,
        selectedFilterChips: state.selectedFilterChips.filter(
          (chip) => !action.payload.includes(chip.id)
        ),
      };

    default:
      return state;
  }
};

export default filtersReducer;
