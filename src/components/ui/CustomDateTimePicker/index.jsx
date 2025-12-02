import { FormHelperText } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import { CalendarClock } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import CustomLabel from '../CustomLabel';

const CustomDateTimePicker = ({
  value,
  onChange,
  label,
  name,
  size = 'medium',
  id,
  required = false,
  ampm = true,
  disabled = false,
  minDateTime,
  maxDateTime,
  format = 'MM/DD/YYYY hh:mm A',
  error = false,
  helperText = '',
  ...props
}) => {
  const handleDateTimeChange = (dateTime) => {
    if (onChange) {
      // Serialize the datetime to prevent non-serializable values in Redux
      const serializedDateTime = dateTime ? dateTime.toISOString() : null;
      onChange({ target: { name, value: serializedDateTime } });
    }
  };

  const getInputHeight = (size) => {
    switch (size) {
      case 'small':
        return '30px';
      case 'large':
        return '46px';
      default: // medium
        return '36px';
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <CustomLabel label={label} size={size} id={id} required={required} />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateTimePicker
          value={value ? dayjs(value) : null}
          onChange={handleDateTimeChange}
          ampm={ampm}
          disabled={disabled}
          minDateTime={minDateTime}
          maxDateTime={maxDateTime}
          format={format}
          slots={{
            openPickerIcon: CalendarClock,
          }}
          slotProps={{
            textField: {
              fullWidth: true,
              size: size,
              sx: {
                border: error ? '1px solid red': '',
                borderRadius: '4px',
                '& .MuiInputBase-root': {
                  backgroundColor: palette.background.default,
                  height: getInputHeight(size),
                },
                '& .MuiInputAdornment-root': {
                  marginLeft: '0px',
                  marginRight: '18px !important',
                },
                '& .MuiOutlinedInput-input': {
                  // padding:
                  //   size === 'small'
                  //     ? '6px 14px'
                  //     : size === 'large'
                  //     ? '14px 20px'
                  //     : '10px 16px', // medium
                },
              },
            },
          }}
          {...props}
        />
        <FormHelperText sx={{color: 'red', mt: -4}}>{helperText}</FormHelperText>
      </LocalizationProvider>
    </div>
  );
};

CustomDateTimePicker.propTypes = {
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  id: PropTypes.string,
  required: PropTypes.bool,
  ampm: PropTypes.bool,
  disabled: PropTypes.bool,
  minDateTime: PropTypes.any,
  maxDateTime: PropTypes.any,
  format: PropTypes.string,
  error: PropTypes.bool,
  helperText: PropTypes.string,
};

export default CustomDateTimePicker;
