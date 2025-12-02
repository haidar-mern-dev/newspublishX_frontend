import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../../store/actions/filtersActions';
import { VIEW_TYPE_OPTIONS } from '../../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../../ui';

function ViewTypeSelection({
  filterCategory,
  filterType
}) {
  const dispatch = useDispatch();

  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.[filterType] || {
      selectedViewType: { label: 'Thumbnail View', value: 'thumbnail' }
    }
  );  

  const [selectedViewType, setSelectedViewType] = useState(
    ""
  );

  const handleViewTypeChange = (e) => {
    const value = e.target.value;
    setSelectedViewType(value);
  };

  const updateReduxState = useCallback(() => {
    const newValue = {
      selectedViewType
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    const viewTypeOption = VIEW_TYPE_OPTIONS.find(
      option => option.value === selectedViewType.value
    );

    if (viewTypeOption) {
      dispatch(addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `View Type: ${viewTypeOption?.label}`,
        value: newValue
      }));
    }
  }, [
    filterCategory,
    filterType,
    selectedViewType,
    dispatch,
  ]);

  useEffect(() => {
    if(selectedViewType) {
      updateReduxState();
    }
  }, [selectedViewType]);

  useEffect(() => {
    if(filterValue) {
      const value = VIEW_TYPE_OPTIONS.find(option => option.value === filterValue.selectedViewType.value);
      setSelectedViewType(value);
    }
  }, [filterValue]);


  return (
    <Box>
      <UiComponents.CustomSelect
        size="large"
        label="View Type"
        value={selectedViewType}
        options={VIEW_TYPE_OPTIONS}
        onChange={handleViewTypeChange}
      />
    </Box>
  );
}

ViewTypeSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default ViewTypeSelection;