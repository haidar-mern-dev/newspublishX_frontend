import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect } from 'react';

import { CustomSelect, StarredDatePicker } from '../../ui';
import DatePickerChips from '../../ui/StarredDatePicker/DatePickerChips';

const STORAGE_KEY = 'publication_date_filter';

const PublicationDateFilter = ({
  publications = [],
  selectedPublication,
  selectedDate,
  onPublicationChange,
  onDateChange,
  customStyles = {},
  showChips = true,
  setTopMargin,
}) => {
  useEffect(() => {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        
        if (!selectedPublication && parsedData.publication && publications.length > 0) {
          onPublicationChange(parsedData.publication);
        }
        if (!selectedDate && parsedData.selectedDate) {
          onDateChange(parsedData.selectedDate);
        }
      } catch (error) {
        console.error('Error parsing stored publication date filter:', error);
      }
    }
  }, [publications]); 

  // Persist publication and date selections to localStorage
  useEffect(() => {
    if (selectedPublication || selectedDate) {
      const dataToStore = {
        publication: selectedPublication,
        selectedDate: selectedDate,
        timestamp: Date.now()
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore));
      } catch (error) {
        console.error('Error storing publication date filter:', error);
      }
    }
  }, [selectedPublication, selectedDate]);

  const handlePublicationChange = (event) => {
    onPublicationChange(event.target.value);
  };

  const handleDateChange = (event) => {
    // Handle both event objects and direct date strings
    let dateValue;
    if (typeof event === 'string') {
      // Direct date string from chip click
      dateValue = event;
    } else if (event?.target?.value) {
      // Event object from date picker
      dateValue = event.target.value;
    } else {
      // Fallback
      dateValue = event;
    }
    
    onDateChange(dateValue);
  };

  const handleChipClick = (dateString) => {
    // Pass the date string directly to our handleDateChange
    handleDateChange(dateString);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        ...customStyles,
      }}
    >
      {showChips && (
        <DatePickerChips
          selectedDate={selectedDate}
          onChipClick={handleChipClick}
          maxChipsToShow={3}
          showAll={false}
          sx={{ mt: 0 }}
          setTopMargin={setTopMargin}
        />
      )}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <CustomSelect
          size="small"
          options={publications}
          onChange={handlePublicationChange}
          value={selectedPublication}
          placeholder="Publication"
          minWidth={200}
        />
        <StarredDatePicker
          value={selectedDate}
          onChange={handleDateChange}
          name="publicationDate"
          id="publication-date-picker"
          placeholder="Choose a date"
          customHeight="30px"
          sx={{ height: '20px !important' }}
          maxwidth="200px"
        />
      </Box>
    </Box>
  );
};

PublicationDateFilter.propTypes = {
  publications: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  selectedPublication: PropTypes.shape({
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    label: PropTypes.string.isRequired,
  }),
  selectedDate: PropTypes.string,
  onPublicationChange: PropTypes.func.isRequired,
  onDateChange: PropTypes.func.isRequired,
  customStyles: PropTypes.object,
  showChips: PropTypes.bool,
  setTopMargin: PropTypes.func,
};

export default PublicationDateFilter; 