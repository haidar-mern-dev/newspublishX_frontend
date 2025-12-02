import { Box, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  mediaRetouchedOptions,
} from '../../utils/storiesMediaUtils/mediaUtils';
import { formatDateYMD } from '../../utils/storiesMediaUtils/storiesUtils';
import {
  CustomButton,
  CustomDatePicker,
  CustomSelect,
} from '../ui';

const MediaAdvancedFilters = ({
  open,
  onClose,
  onApply,
  currentFilters,
}) => {
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  
  // Local state for form values - only updates when Apply is clicked
  const [formData, setFormData] = useState({
    from_date: null,
    to_date: null,
    retouched: '',
  });

  // Initialize form data when modal opens or currentFilters change
  useEffect(() => {
    if (open) {
      setFormData({
        from_date: currentFilters?.from_date || null,
        to_date: currentFilters?.to_date || null,
        retouched: currentFilters?.retouched || '',
      });
    }
  }, [open, currentFilters]);

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value ? formatDateYMD(value) : null,
    }));
  };

  const handleSelectChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApply = () => {
    // Apply the current form data to the parent component
    onApply(formData);
    onClose();
  };

  const handleReset = () => {
    // Reset to original values from currentFilters
    setFormData({
      from_date: currentFilters?.from_date || null,
      to_date: currentFilters?.to_date || null,
      retouched: currentFilters?.retouched || '',
    });
  };

  const handleClearAll = () => {
    // Clear all filters
    setFormData({
      from_date: null,
      to_date: null,
      retouched: '',
    });
  };

  if (!open) return null;

  return (
    <div className="formPad noPad">
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <CustomDatePicker
            label="From"
            name="from_date"
            value={formData.from_date}
            onChange={handleDateChange}
            fullWidth
            format="YYYY-MM-DD"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <CustomDatePicker
            label="To"
            name="to_date"
            value={formData.to_date}
            onChange={handleDateChange}
            fullWidth
            format="YYYY-MM-DD"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <CustomSelect
            label="Retouched"
            name="retouched"
            value={formData.retouched}
            onChange={handleSelectChange}
            options={mediaRetouchedOptions}
            fullWidth
          />
        </Grid>
      </Grid>
      <Box
        sx={{
          marginTop: 2,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ display: 'flex', gap: 1 }}>
          <CustomButton 
            variant="outlined" 
            color="secondary" 
            onClick={handleReset}
          >
            Reset
          </CustomButton>
          <CustomButton 
            variant="outlined" 
            color="secondary" 
            onClick={handleClearAll}
          >
            Clear All
          </CustomButton>
        </Box>
        <CustomButton
          variant="contained"
          color="primary"
          onClick={handleApply}
        >
          Apply
        </CustomButton>
      </Box>
    </div>
  );
};

MediaAdvancedFilters.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onApply: PropTypes.func.isRequired,
  currentFilters: PropTypes.object,
};

export default MediaAdvancedFilters;
