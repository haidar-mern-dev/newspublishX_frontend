import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../../store/actions/filtersActions';
import { NEWS_PRIORITY_OPTIONS } from '../../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../../ui';

function PrioritySelection({ 
  filterCategory, 
  filterType 
}) {
  const dispatch = useDispatch();
  
  const filterValue = useSelector((state) => 
    state.filters.filterValues[filterCategory]?.[filterType] || {
      selectedPriority: 'highest_priority'
    }
  );
  
  const [selectedPriority, setSelectedPriority] = useState(
    filterValue.selectedPriority || 'highest_priority'
  );



  const updateReduxState = useCallback(() => {
    const newValue = {
      selectedPriority
    };
    
    dispatch(setFilterValue(filterCategory, filterType, newValue));
    
    const priorityOption = NEWS_PRIORITY_OPTIONS.find(
      option => option.value === selectedPriority.value
    );
    
    if (priorityOption) {
      dispatch(addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Priority: ${priorityOption.label}`,
        value: newValue
      }));
    }
  }, [
    filterCategory, 
    filterType, 
    selectedPriority,
    dispatch
  ]);

  useEffect(() => {
    updateReduxState();
  }, [selectedPriority]);

  const handlePriorityChange = (e) => {
    const value = e.target.value;
    setSelectedPriority(value);
  };

  return (
    <Box>
      <UiComponents.CustomSelect
        size="large"
        label="Priority"
        value={selectedPriority}
        options={NEWS_PRIORITY_OPTIONS}
        onChange={handlePriorityChange}
      />
    </Box>
  );
}

PrioritySelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default PrioritySelection;