import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { endPoints } from '../../../../../api/endpoints';
import { getApiCall } from '../../../../../api/methods';
import {
  setFilterValue,
  addFilterChip,
} from '../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../ui';

function LanguageSelection({ filterCategory, filterType }) {
  const dispatch = useDispatch();
  const [languageOptions, setLanguageOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Get existing filter values from Redux
  const filterValue = useSelector(
    (state) => state.filters.filterValues[filterCategory]?.[filterType]
  );

  // Initialize selected value from Redux or empty
  const [selectedLanguage, setSelectedLanguage] = useState(
    filterValue ? {
      label: filterValue.label,
      value: filterValue.value
    } : ''
  );

  const fetchLanguageOptions = async () => {
    setIsLoading(true);
    try {
      const response = await getApiCall(endPoints.stories.getLanguages);
      if (response?.data) {
        const formattedOptions = response.data.map((lang) => ({
          label: lang.lm_lang_name,
          value: lang.lm_main_type
        }));
        setLanguageOptions(formattedOptions);

        // If there's a selected value, update it with the fresh data
        if (selectedLanguage) {
          const currentOption = formattedOptions.find(
            opt => opt.value === selectedLanguage.value
          );
          if (currentOption) {
            setSelectedLanguage(currentOption);
          }
        }
      }
    } catch (error) {
      console.error('Error fetching languages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLanguageOptions();
  }, []);

  const updateReduxState = (newValue) => {
    if (!newValue) {
      dispatch(setFilterValue(filterCategory, filterType, null));
      return;
    }

    const filterData = {
      value: newValue.value,
      label: newValue.label
    };

    // Update filter value in Redux
    dispatch(setFilterValue(filterCategory, filterType, filterData));

    // Add filter chip
    dispatch(
      addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Language: ${newValue.label}`,
        value: filterData,
      })
    );
  };

  const handleLanguageChange = (event) => {
    const newValue = event.target.value;
    setSelectedLanguage(newValue);
    updateReduxState(newValue);
  };

  return (
    <Box>
      <UiComponents.CustomSelect
        label="Language"
        size="large"
        options={languageOptions}
        value={selectedLanguage}
        onChange={handleLanguageChange}
        disabled={isLoading}
        placeholder="Select Language"
      />
    </Box>
  );
}

LanguageSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default LanguageSelection;
