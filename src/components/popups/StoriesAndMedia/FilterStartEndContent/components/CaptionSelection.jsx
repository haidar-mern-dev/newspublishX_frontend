import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../store/actions/filtersActions';
import * as UiComponents from '../../../../ui';

function CaptionSelection({ 
  filterCategory, 
  filterType 
}) {
  const dispatch = useDispatch();
  
  const filterValue = useSelector((state) => 
    state.filters.filterValues[filterCategory]?.[filterType] || {
      caption: '',
      description: ''
    }
  );
  
  const debounceTimer = useRef(null);
  
  const [caption, setCaption] = useState(filterValue.caption || '');
  const [description, setDescription] = useState(filterValue.description || '');

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const updateReduxState = (value, type) => {
    const newValue = {
      caption: `${type === 'caption' ? value : caption}`,
      description: `${type === 'description' ? value : description}`
    };
    
    dispatch(setFilterValue(filterCategory, filterType, newValue));
    
    const chips = [];
    
    if (caption && type === 'caption') {
      chips.push({
        id: `${filterCategory}-${filterType}-caption-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Caption: ${value}`,
        value: { caption }
      });
    }
    
    chips.forEach(chip => dispatch(addFilterChip(chip)));
  };

  const handleCaptionChange = (e) => {
    const value = e.target.value;
    setCaption(value);
    
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    debounceTimer.current = setTimeout(() => {
      updateReduxState(value, 'caption');
    }, 300);
  };

  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    setDescription(value);
    
    // Clear previous debounce timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    debounceTimer.current = setTimeout(() => {
      updateReduxState(value, 'description');
    }, 300);
  };

  return (
    <Box>
      <UiComponents.CustomInput
        label="Caption"
        name="Caption"
        value={caption}
        onChange={handleCaptionChange}
      />
      <UiComponents.CustomInput
        label="Description"
        name="Description"
        value={description}
        onChange={handleDescriptionChange}
      />
    </Box>
  );
}

// PropTypes for type checking
CaptionSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default CaptionSelection;