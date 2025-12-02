import { FormHelperText } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';
import { Clock1 } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import CustomLabel from '../CustomLabel';

const CustomTimePicker = ({
  value,
  onChange,
  label,
  name,
  size = 'medium',
  id,
  required = false,
  ampm = true,
  disabled = false,
  minTime,
  maxTime,
  inputFormat = 'hh:mm A',
  error = false,
  helperText = '',
  ...props
}) => {
  const handleTimeChange = (time) => {
    if (onChange) {
      // Serialize the time to prevent non-serializable values in Redux
      const serializedTime = time ? time.format('HH:mm') : null;
      onChange({ target: { name, value: serializedTime } });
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
        <TimePicker
          value={dayjs(value).isValid() ? dayjs(value) : null}
          onChange={handleTimeChange}
          ampm={ampm}
          disabled={disabled}
          minTime={minTime}
          maxTime={maxTime}
          inputFormat={inputFormat}
          slots={{
            openPickerIcon: Clock1,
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

CustomTimePicker.propTypes = {
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  id: PropTypes.string,
  required: PropTypes.bool,
  ampm: PropTypes.bool,
  disabled: PropTypes.bool,
  minTime: PropTypes.any,
  maxTime: PropTypes.any,
  inputFormat: PropTypes.string,
  error: PropTypes.bool,
  helperText: PropTypes.string,
};

export default CustomTimePicker;
