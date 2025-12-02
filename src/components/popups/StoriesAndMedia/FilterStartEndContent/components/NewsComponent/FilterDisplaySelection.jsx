import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../../store/actions/filtersActions';
import palette from '../../../../../../theme/palette';
import { SORT_BY_OPTIONS, SORT_ORDER_OPTIONS } from '../../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../../ui';


function FilterDisplaySelection({ 
  filterCategory, 
  filterType 
}) {
  const dispatch = useDispatch();
  
  const filterValue = useSelector((state) => 
    state.filters.filterValues[filterCategory]?.[filterType] 
  || {
      totalRecords: '',
      displayRecords: '',
      sortBy: 'date_created',
      sortOrder: 'asc'
    }
  );
  
  const [totalRecords, setTotalRecords] = useState(
    filterValue.totalRecords || ''
  );
  
  const [displayRecords, setDisplayRecords] = useState(
    filterValue.displayRecords || ''
  );
  
  const [sortBy, setSortBy] = useState(
    filterValue.sortBy || 'date_created'
  );
  
  const [sortOrder, setSortOrder] = useState(
    filterValue.sortOrder || 'asc'
  );

  const handleTotalRecordsChange = (e) => {
    const value = e.target.value;
    setTotalRecords(value);
  };

  const handleDisplayRecordsChange = (e) => {
    const value = e.target.value;
    setDisplayRecords(value);
  };

  const handleSortByChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
  };

  const handleSortOrderChange = (e) => {
    const value = e.target.value;
    setSortOrder(value);
  };

  const updateReduxState = useCallback(() => {
    const newValue = {
      totalRecords,
      displayRecords,
      sortBy,
      sortOrder
    };
    
    dispatch(setFilterValue(filterCategory, filterType, newValue));
    
    const chips = [];
    
      chips.push({
        id: `${filterCategory}-${filterType}-total-records-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Filter Display`,
        value: { totalRecords, displayRecords, sortBy, sortOrder }
      });
    

    
    chips.forEach(chip => dispatch(addFilterChip(chip)));
  }, [
    filterCategory, 
    filterType, 
    totalRecords,
    displayRecords,
    sortBy,
    sortOrder,
    dispatch
  ]);

  useEffect(() => {
    updateReduxState();
  }, [
    totalRecords, 
    displayRecords, 
    sortBy, 
    sortOrder, 
    updateReduxState
  ]);

  useEffect(() => {
    if(filterValue?.sortBy || filterValue?.sortOrder) {
      setSortBy(SORT_BY_OPTIONS.find(option => option.value === filterValue.sortBy) || 
      { label: 'Date Created', value: 'date_created' });
      setSortOrder(SORT_ORDER_OPTIONS.find(option => option.value === filterValue.sortOrder) || 
      { label: 'Ascending', value: 'asc' });
    }
  }, []);

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
      <Box>
        <Typography
          variant="body1"
          sx={{ color: palette.variables.greyishBlue }}
          fontWeight={700}
          mb={2}
        >
          Total number of Records
        </Typography>
        <UiComponents.CustomInput
          size="large"
          placeholder="Enter number of records to display"
          value={totalRecords}
          onChange={handleTotalRecordsChange}
        />
      </Box>
      <Box>
        <Typography
          variant="body1"
          sx={{ color: palette.variables.greyishBlue }}
          fontWeight={700}
          mb={2}
        >
          Display
        </Typography>
        <UiComponents.CustomInput
          size="large"
          placeholder="Enter number of records to display"
          value={displayRecords}
          onChange={handleDisplayRecordsChange}
        />
      </Box>
      <Box>
        <Typography
          variant="body1"
          sx={{ color: palette.variables.greyishBlue }}
          fontWeight={700}
          mb={2}
        >
          Sort By
        </Typography>
        <UiComponents.CustomSelect
          size="large"
          options={SORT_BY_OPTIONS}
          value={sortBy}
          onChange={handleSortByChange}
        />
      </Box>
      <Box>
        <Typography
          variant="body1"
          sx={{ color: palette.variables.greyishBlue }}
          fontWeight={700}
          mb={2}
        >
          Sort Order
        </Typography>
        <UiComponents.CustomSelect
          size="large"
          options={SORT_ORDER_OPTIONS}
          value={sortOrder}
          onChange={handleSortOrderChange}
        />
      </Box>
    </Box>
  );
}

FilterDisplaySelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default FilterDisplaySelection;
