import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip, resetFilter } from '../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../ui';

function MediaTitileSelection({ filterCategory, filterType }) {
  const dispatch = useDispatch();
  
  const filterValue = useSelector((state) => 
    state.filters.filterValues[filterCategory]?.[filterType] || {
      headline: '',
      mediaCode: ''
    }
  );
  
  const debounceTimer = useRef(null);
  
  const [headline, setHeadline] = useState(filterValue.headline || '');
  const [mediaCode, setMediaCode] = useState(filterValue.mediaCode || '');

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const updateReduxState = (currentHeadline, currentMediaCode) => {
    const newValue = {
      headline: currentHeadline,
      mediaCode: currentMediaCode
    };
    
    // Update filter values in Redux
    dispatch(setFilterValue(filterCategory, filterType, newValue));
    
    // Create filter chips for non-empty values
    const chips = [];
    
    if (currentHeadline) {
      chips.push({
        id: `${filterCategory}-${filterType}-headline-${uuidv4()}`,
        category: filterCategory,
        type: `${filterType}_title`,
        label: `Media Headline: ${currentHeadline}`,
        value: { headline: currentHeadline }
      });
    }
    if(currentHeadline === '') {
      dispatch(resetFilter(`${filterCategory}_title`, filterType));
    }
    
    // Dispatch chips
    chips.forEach(chip => dispatch(addFilterChip(chip)));
  };

  // Handle headline change with debounce
  const handleHeadlineChange = (e) => {
    const value = e.target.value;
    setHeadline(value);
    
    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    // Set new debounce timer
    debounceTimer.current = setTimeout(() => {
      updateReduxState(value, mediaCode);
    }, 300);
  };

  // Handle media code change with debounce
  const handleMediaCodeChange = (e) => {
    const value = e.target.value;
    setMediaCode(value);
    
    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    // Set new debounce timer
    debounceTimer.current = setTimeout(() => {
      updateReduxState(headline, value);
    }, 300);
  };

  return (
    <Box>
      <UiComponents.CustomInput
        label="Headline"
        name="Headline"
        value={headline}
        onChange={handleHeadlineChange}
      />
      <UiComponents.CustomInput
        label="Media Code"
        name="Media Code"
        value={mediaCode}
        onChange={handleMediaCodeChange}
      />
    </Box>
  );
}

// PropTypes for type checking
MediaTitileSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default MediaTitileSelection;