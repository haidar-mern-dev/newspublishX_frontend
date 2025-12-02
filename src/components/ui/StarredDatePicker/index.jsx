import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { useState, useEffect, useMemo } from 'react';
import CustomDatePicker from '../CustomDatePicker';
import './styles.scss';

const STARRED_DATES_KEY = 'starred_dates';

const StarredDatePicker = ({
  value,
  onChange,
  name,
  size = 'medium',
  id,
  required = false,
  placeholder = 'DD-MM-YYYY',
  maxWidth = '300px',
  customHeight = undefined,
  onStarredDatesChange,
  ...props
}) => {
  const [starredDates, setStarredDates] = useState([]);

  // Load starred dates from localStorage on component mount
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

  // Check if the current selected date is starred
  const isCurrentDateStarred = useMemo(() => {
    if (!value || !dayjs(value).isValid()) return false;
    const currentDateString = dayjs(value).format('YYYY-MM-DD');
    return starredDates.some(date => date.date === currentDateString);
  }, [value, starredDates]);

  // Save starred dates to localStorage whenever they change
  const saveStarredDates = (dates) => {
    try {
      localStorage.setItem(STARRED_DATES_KEY, JSON.stringify(dates));
      setStarredDates(dates);
      
      // Notify parent component of starred dates change
      if (typeof onStarredDatesChange === 'function') {
        onStarredDatesChange(dates);
      }
      
      // Dispatch custom event for same-tab updates
      window.dispatchEvent(new CustomEvent('starredDatesChanged'));
    } catch (error) {
      console.error('Failed to save starred dates to localStorage:', error);
    }
  };

  // Toggle star for the current selected date
  const handleStarToggle = () => {
    if (!value || !dayjs(value).isValid()) return;

    const currentDateString = dayjs(value).format('YYYY-MM-DD');
    const currentDateFormatted = dayjs(value).format('DD-MM-YYYY');
    
    if (isCurrentDateStarred) {
      // Remove from starred dates
      const updatedDates = starredDates.filter(date => date.date !== currentDateString);
      saveStarredDates(updatedDates);
    } else {
      // Add to starred dates
      const newStarredDate = {
        date: currentDateString,
        formattedDate: currentDateFormatted,
        timestamp: Date.now()
      };
      const updatedDates = [...starredDates, newStarredDate];
      saveStarredDates(updatedDates);
    }
  };

  return (
    <div className="starred-date-picker" style={{ width: '100%', maxWidth }}>
      <CustomDatePicker
        value={value}
        onChange={onChange}
        name={name}
        size={size}
        id={id}
        required={required}
        placeholder={placeholder}
        customHeight={customHeight}
        isStar={true}
        isStarFunction={handleStarToggle}
        starFilled={isCurrentDateStarred}
        {...props}
      />
    </div>
  );
};

StarredDatePicker.propTypes = {
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  id: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  maxWidth: PropTypes.string,
  customHeight: PropTypes.string,
  onStarredDatesChange: PropTypes.func,
};

export default StarredDatePicker; 