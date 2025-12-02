import { Box } from '@mui/material';
import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { setFilterValue, addFilterChip } from '../../../../../../store/actions/filtersActions';
import { DATE_RANGE_OPTIONS, DATE_SELECTION_OPTIONS } from '../../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../../ui';

function NewsDateSelection({
  filterCategory,
  filterType
}) {
  const dispatch = useDispatch();

  // Get existing filter values from Redux or use defaults
  const filterValue = useSelector((state) =>
    state.filters.filterValues[filterCategory]?.news_date
  );

  // Only populate values if they exist (edit mode), otherwise leave empty (create mode)
  const [selectedDateRange, setSelectedDateRange] = useState(
    filterValue?.selectedDateRange || null
  );

  const [selectedDateSelection, setSelectedDateSelection] = useState(
    filterValue?.selectedDateSelection || null
  );

  const [startDate, setStartDate] = useState(
    filterValue?.startDate ? dayjs(filterValue.startDate) : dayjs()
  );

  const [endDate, setEndDate] = useState(
    filterValue?.endDate ? dayjs(filterValue.endDate) : dayjs()
  );

  const [selectionValue, setSelectionValue] = useState(
    filterValue?.selectionValue || ''
  );

  console.log('filterValue cc', filterValue);
  const formatDateForDisplay = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString();
  };

  // Memoized update function to ensure immediate state update
  const updateReduxState = useCallback(() => {
    // Don't dispatch anything if no date range is selected (create mode)
    if (!selectedDateRange) {
      return;
    }

    const newValue = {
      selectedDateRange,
      selectedDateSelection:
        selectedDateRange.value === 'before' ? selectedDateSelection : null,
      startDate:
        selectedDateRange.value === 'date_range'
          ? formatDateForDisplay(startDate)
          : selectedDateRange.value === 'today' ? formatDateForDisplay(startDate)
            : selectedDateRange.value === 'all_dates' ? null : null,
      endDate:
        selectedDateRange.value === 'date_range'
          ? formatDateForDisplay(endDate)
          : selectedDateRange.value === 'today' ? formatDateForDisplay(endDate)
            : selectedDateRange.value === 'all_dates' ? null : null,
      selectionValue:
        selectedDateRange.value === 'before' ? selectionValue : null,
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    const chips = [];

    switch (selectedDateRange.value) {
      case 'all_dates':
        chips.push({
          id: `${filterCategory}-${filterType}-all-dates-${uuidv4()}`,
          category: filterCategory,
          type: filterType,
          label: 'Date: All Dates',
          value: newValue
        });
        break;

      case 'before':
        chips.push({
          id: `${filterCategory}-${filterType}-before-${uuidv4()}`,
          category: filterCategory,
          type: filterType,
          label: `Date: Before (${selectionValue} ${selectedDateSelection?.label || ''})`,
          value: newValue
        });
        break;

      case 'today':
        chips.push({
          id: `${filterCategory}-${filterType}-today-${uuidv4()}`,
          category: filterCategory,
          type: filterType,
          label: 'Date: Today',
          value: newValue
        });
        break;

      case 'date_range':
        chips.push({
          id: `${filterCategory}-${filterType}-range-${uuidv4()}`,
          category: filterCategory,
          type: filterType,
          label: `Date: ${formatDateForDisplay(startDate)} to ${formatDateForDisplay(endDate)}`,
          value: newValue,
        });
        break;
    }

    // Dispatch chips
    chips.forEach(chip => dispatch(addFilterChip(chip)));
  }, [
    filterCategory,
    filterType,
    selectedDateRange,
    selectedDateSelection,
    startDate,
    endDate,
    selectionValue,
    dispatch
  ]);

  useEffect(() => {
    updateReduxState();
  }, [
    selectedDateRange,
    selectedDateSelection,
    startDate,
    endDate,
    selectionValue,
    updateReduxState
  ]);

  // Handle date range selection change
  const handleDateRangeChange = (e) => {
    const value = e.target.value;

    // Reset other states based on selected range
    const today = new Date();
    switch (value.value) {
      case 'all_dates':
        // Reset all date-related states for all dates
        setStartDate(today);
        // setEndDate(today);
        setSelectionValue('');
        break;
      case 'today':
        setStartDate(today);
        setEndDate(today);
        setSelectionValue('');
        break;
      case 'date_range':
        // Keep current dates for date range
        break;
      case 'before':
        // Reset dates for before selection
        setStartDate(today);
        setEndDate(today);
        break;
      default:
        setStartDate(today);
        setEndDate(today);
        setSelectionValue('');
    }

    // Update state and trigger Redux update
    setSelectedDateRange(value);
  };

  // Handle date selection change for 'all_dates'
  const handleDateSelectionChange = (e) => {
    const value = e.target.value;
    setSelectedDateSelection(value);
  };

  // Handle selection value change for 'all_dates'
  const handleSelectionValueChange = (e) => {
    const value = e.target.value;
    setSelectionValue(value);
  };

  // Handle start date change
  const handleStartDateChange = (e) => {
    setStartDate(e.target.value);
  };

  // Handle end date change
  const handleEndDateChange = (e) => {
    setEndDate(e.target.value);
  };

  return (
    <>
      <Box sx={{ marginBottom: 4 }}>
        <UiComponents.CustomSelect
          size="large"
          label="Date Range"
          options={DATE_RANGE_OPTIONS}
          value={selectedDateRange}
          onChange={handleDateRangeChange}
        />
      </Box>

      {selectedDateRange?.value === 'before' && (
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <UiComponents.CustomInput
            size="large"
            label="Selection"
            value={selectionValue}
            onChange={handleSelectionValueChange}
          />
          <UiComponents.CustomSelect
            size="large"
            label="Date Range"
            options={DATE_SELECTION_OPTIONS}
            value={selectedDateSelection}
            onChange={handleDateSelectionChange}
          />
        </Box>
      )}

      {selectedDateRange?.value === 'date_range' && (
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <UiComponents.CustomDatePicker
            label="Start Date"
            value={startDate}
            onChange={handleStartDateChange}
            name="startDate"
            isInPopup={true}
          />
          <UiComponents.CustomDatePicker
            label="End Date"
            value={endDate}
            onChange={handleEndDateChange}
            name="endDate"
            isInPopup={true}
          />
        </Box>
      )}
    </>
  );
}

// PropTypes for type checking
NewsDateSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default NewsDateSelection;
