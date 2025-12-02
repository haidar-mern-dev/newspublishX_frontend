import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../ui';

function PageNumberSelection({ 
  pageNumberOptions, 
  filterCategory, 
  filterType 
}) {
  const dispatch = useDispatch();
  
  // Get existing filter values from Redux or use defaults
  const filterValue = useSelector((state) => 
    state.filters.filterValues[filterCategory]?.[filterType] || {
      pageNumber: ''
    }
  );

  const findPageNumber = pageNumberOptions?.find(
    (option) => option.value === Number(filterValue.pageNumber?.value)
  );
  
  const debounceTimer = useRef(null);
  
  // Combine default and provided page number options
  const combinedPageNumberOptions = [
    {
      label: 'Default Page',
      value: 'default',
    },
    ...pageNumberOptions.map((option) => ({
      label: option.title,
      value: option.value,
    })),
  ];

  useEffect(() => {
    setPageNumber(findPageNumber || '');
  }, [filterValue]);

  // Local state initialized from Redux
  const [pageNumber, setPageNumber] = useState(
    filterValue.pageNumber || ''
  );

  // Clean up debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  // Update Redux state and create filter chips
  const updateReduxState = (value) => {
    const newValue = {
      pageNumber: value
    };
    
    // Dispatch the new filter value
    dispatch(setFilterValue(filterCategory, filterType, newValue));
    
    // Create chip if a page number is selected
    if (value && value !== 'default') {
      const pageOption = combinedPageNumberOptions.find(
        option => option.value === value?.value
      );
      const pageLabel = pageOption ? pageOption.label : 'Unknown Page';
      
      dispatch(addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Page: ${pageLabel}`,
        value: newValue
      }));
    }
  };

  // Handle page number selection change
  const handlePageNumberChange = (e) => {
    const value = e.target.value;
    setPageNumber(value);
    
    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    // Set new debounce timer
    debounceTimer.current = setTimeout(() => {
      updateReduxState(value);
    }, 300);
  };

  return (
    <Box>
      <Typography variant="body1" fontWeight={700} sx={{ mb: 2 }}>
        Page Number
      </Typography>
      <UiComponents.CustomSelect
        size="large"
        options={combinedPageNumberOptions}
        value={pageNumber}
        onChange={handlePageNumberChange}
      />
    </Box>
  );
}

// PropTypes for type checking
PageNumberSelection.propTypes = {
  pageNumberOptions: PropTypes.array.isRequired,
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default PageNumberSelection;