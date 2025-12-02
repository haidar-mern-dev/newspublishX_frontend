import { Box, Chip } from '@mui/material';
import dayjs from 'dayjs';
import { Star, X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

const STARRED_DATES_KEY = 'starred_dates';

const DatePickerChips = ({
  maxChipsToShow = 5,
  onChipClick,
  onChipDelete,
  selectedDate,
  showAll = true,
  sx = {},
  setTopMargin,
}) => {
  const [starredDates, setStarredDates] = useState([]);

  useEffect(() => {
    const loadStarredDates = () => {
      const savedStarredDates = localStorage.getItem(STARRED_DATES_KEY);
      if (savedStarredDates) {
        try {
          const parsedDates = JSON.parse(savedStarredDates);
          setStarredDates(parsedDates);
        } catch (error) {
          console.error('Failed to parse starred dates from localStorage:', error);
          setStarredDates([]);
        }
      } else {
        setStarredDates([]);
      }
    };

    loadStarredDates();

    // Listen for localStorage changes from other components
    const handleStorageChange = (e) => {
      if (e.key === STARRED_DATES_KEY) {
        loadStarredDates();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Also listen for custom events for same-tab updates
    const handleCustomStorageChange = () => {
      loadStarredDates();
    };

    window.addEventListener('starredDatesChanged', handleCustomStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('starredDatesChanged', handleCustomStorageChange);
    };
  }, []);

  const handleDelete = (dateToRemove) => {
    const updatedDates = starredDates.filter(date => date.date !== dateToRemove);
    setStarredDates(updatedDates);
    localStorage.setItem(STARRED_DATES_KEY, JSON.stringify(updatedDates));
    
    // Dispatch custom event for same-tab updates
    window.dispatchEvent(new CustomEvent('starredDatesChanged'));
    
    if (onChipDelete) onChipDelete(dateToRemove, updatedDates);
  };

  const handleChipClick = (dateString) => {
    if (onChipClick) onChipClick(dateString);
  };

  const displayDates = [...starredDates]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, showAll ? starredDates.length : maxChipsToShow);

  if (displayDates.length === 0) {
    setTopMargin(false);
    return null;
  }

  return (
    <Box
      className="starred-dates-chips"
      sx={{
        mt: 2,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1,
        ...sx,
      }}
    >
      {displayDates.map((starredDate) => {
        const isSelected =
          selectedDate &&
          dayjs(selectedDate).isValid() &&
          dayjs(selectedDate).format('YYYY-MM-DD') === starredDate.date;
        setTopMargin(true);

        return (
          <Chip
            key={starredDate.date}
            label={starredDate.formattedDate}
            size="small"
            variant={isSelected ? 'filled' : 'outlined'}
            color={isSelected ? 'primary' : 'default'}
            icon={
              <Star
                size={14}
                fill={isSelected ? 'white' : 'gold'}
                color={isSelected ? 'white' : 'gold'}
              />
            }
            onClick={() => handleChipClick(starredDate.date)}
            onDelete={() => handleDelete(starredDate.date)}
            deleteIcon={<X size={14} />}
            sx={{
              cursor: 'pointer',
              '& .MuiChip-deleteIcon': {
                fontSize: '14px',
              },
              '&:hover': {
                backgroundColor: isSelected
                  ? 'primary.dark'
                  : 'action.hover',
              },
            }}
          />
        );
      })}
      {!showAll && starredDates.length > maxChipsToShow && (
        <Chip
          label={`+${starredDates.length - maxChipsToShow} more`}
          size="small"
          variant="outlined"
          sx={{ color: 'text.secondary' }}
        />
      )}
    </Box>
  );
};

DatePickerChips.propTypes = {
  maxChipsToShow: PropTypes.number,
  onChipClick: PropTypes.func,
  onChipDelete: PropTypes.func,
  selectedDate: PropTypes.string,
  showAll: PropTypes.bool,
  sx: PropTypes.object,
  setTopMargin: PropTypes.func,
};

export default DatePickerChips;