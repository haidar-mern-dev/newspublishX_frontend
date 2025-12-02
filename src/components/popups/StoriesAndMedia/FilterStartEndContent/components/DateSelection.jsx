import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import {
  setFilterValue,
  addFilterChip,
} from '../../../../../store/actions/filtersActions';
import { ARTICLE_DATE_RANGE_OPTIONS } from '../../../../../utils/constants/StoriesConstants';
import * as UiComponents from '../../../../ui';

const parseDate = (dateString) => {
  if (!dateString) return new Date();
  return new Date(dateString);
};

// Format date for display in chip
const formatDateForDisplay = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString();
};

function DateSelection({ filterCategory, filterType }) {
  const dispatch = useDispatch();
  const filterValue = useSelector(
    (state) =>
      state.filters.filterValues[filterCategory]?.[filterType]
  );

  // Only populate values if they exist (edit mode), otherwise leave empty (create mode)
  const [selectedDateRange, setSelectedDateRange] = useState(
    filterValue?.selectedDateRange || null
  );

  // Parse the ISO date strings from Redux to Date objects for the component
  const [startDate, setStartDate] = useState(
    filterValue?.startDateStr ? parseDate(filterValue.startDateStr) : new Date()
  );
  const [endDate, setEndDate] = useState(
    filterValue?.endDateStr ? parseDate(filterValue.endDateStr) : new Date()
  );
  const [olderThanDays, setOlderThanDays] = useState(filterValue?.olderThanDays || '0');
  const [xDaysOnwards, setXDaysOnwards] = useState(filterValue?.xDaysOnwards || '0');

  useEffect(() => {
    // Don't dispatch anything if no date range is selected (create mode)
    if (!selectedDateRange) {
      return;
    }

    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    let newStartDate = startDate;
    let newEndDate = endDate;

    switch (selectedDateRange?.value) {
      case 'tomorrow':
        newStartDate = tomorrow;
        newEndDate = tomorrow;
        break;
      case 'yesterday': {
        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);
        newStartDate = yesterday;
        newEndDate = yesterday;
        break;
      }
      case 'last7days': {
        const last7Days = new Date();
        last7Days.setDate(today.getDate() - 7);
        newStartDate = last7Days;
        newEndDate = today;
        break;
      }
      case 'last30days': {
        const last30Days = new Date();
        last30Days.setDate(today.getDate() - 30);
        newStartDate = last30Days;
        newEndDate = today;
        break;
      }
      case 'last90days': {
        const last90Days = new Date();
        last90Days.setDate(today.getDate() - 90);
        newStartDate = last90Days;
        newEndDate = today;
        break;
      }
      case 'last180days': {
        const last180Days = new Date();
        last180Days.setDate(today.getDate() - 180);
        newStartDate = last180Days;
        newEndDate = today;
        break;
      }
      // case 'older_than_days': {
      //   newStartDate = today;
      //   newEndDate = today;
      //   break;
      // }
      // case 'x_days_onwards': {
      //   newStartDate = today;
      //   newEndDate = today;
      //   break;
      // }
      default:
        break;
    }

    setStartDate(newStartDate);
    setEndDate(newEndDate);

    const newValue = {
      selectedDateRange,
      startDateStr:
        newStartDate instanceof Date
          ? newStartDate.toISOString()
          : newStartDate,
      endDateStr:
        newEndDate instanceof Date ? newEndDate.toISOString() : newEndDate,
      olderThanDays: olderThanDays,
      xDaysOnwards: xDaysOnwards,
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    dispatch(
      addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Date: ${selectedDateRange?.label}`,
        value: newValue,
      })
    );
  },
    [
      selectedDateRange,
      dispatch,
      filterCategory,
      filterType,
      olderThanDays,
      xDaysOnwards,
      startDate,
      endDate,
    ]
  );

  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);

    const newValue = {
      selectedDateRange,
      startDateStr:
        newStartDate instanceof Date
          ? newStartDate.toISOString()
          : newStartDate,
      endDateStr: endDate instanceof Date ? endDate.toISOString() : endDate,
      olderThanDays: olderThanDays,
      xDaysOnwards: xDaysOnwards,
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    // Update filter chip
    dispatch(
      addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Date: ${formatDateForDisplay(
          newStartDate
        )} to ${formatDateForDisplay(endDate)}`,
        value: newValue,
      })
    );
  };

  const handleEndDateChange = (e) => {
    const newEndDate = e.target.value;
    setEndDate(newEndDate);

    // Update Redux state with ISO string
    const newValue = {
      selectedDateRange,
      startDateStr:
        startDate instanceof Date ? startDate.toISOString() : startDate,
      endDateStr:
        newEndDate instanceof Date ? newEndDate.toISOString() : newEndDate,
      olderThanDays: olderThanDays,
      xDaysOnwards: xDaysOnwards,
    };

    dispatch(setFilterValue(filterCategory, filterType, newValue));

    // Update filter chip
    dispatch(
      addFilterChip({
        id: `${filterCategory}-${filterType}-${uuidv4()}`,
        category: filterCategory,
        type: filterType,
        label: `Date: ${formatDateForDisplay(
          startDate
        )} to ${formatDateForDisplay(newEndDate)}`,
        value: newValue,
      })
    );
  };

  const handleOlderThanDaysChange = (e) => {
    const newOlderThanDays = e.target.value;
    setOlderThanDays(newOlderThanDays);
  };

  const handleXDaysOnwardsChange = (e) => {
    const newXDaysOnwards = e.target.value;
    setXDaysOnwards(newXDaysOnwards);
  };

  console.log(xDaysOnwards, olderThanDays, "selectedDateRange xxx 234");

  return (
    <>
      <Box>
        <UiComponents.CustomSelect
          size="large"
          label="Date Range"
          options={ARTICLE_DATE_RANGE_OPTIONS}
          value={selectedDateRange}
          onChange={(e) => {
            setSelectedDateRange(e.target.value);
          }}
        />
      </Box>
      {selectedDateRange?.value === 'custom' && (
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
      {selectedDateRange?.value === 'older_than_days' && (
        <Box sx={{ marginBottom: 2.5 }}>
          <UiComponents.CustomInput
            label="Older Than Days"
            type="number"
            name="olderThanDays"
            value={olderThanDays}
            onChange={handleOlderThanDaysChange}
          />
        </Box>
      )}
      {selectedDateRange?.value === 'x_days_onwards' && (
        <Box sx={{ marginBottom: 2.5 }}>
          <UiComponents.CustomInput
            label="X Days Onwards"
            type="number"
            name="xDaysOnwards"
            value={xDaysOnwards}
            onChange={handleXDaysOnwardsChange}
          />
        </Box>
      )}
    </>
  );
}

DateSelection.propTypes = {
  filterCategory: PropTypes.string.isRequired,
  filterType: PropTypes.string.isRequired,
};

export default DateSelection;
