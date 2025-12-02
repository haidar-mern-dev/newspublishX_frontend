import { TextField, InputAdornment, FormHelperText } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import { CalendarDays, Star } from 'lucide-react';
import PropTypes from 'prop-types';
import palette from '../../../theme/palette';
import CustomLabel from '../CustomLabel';
import './styles.scss';

const CustomDatePicker = ({
  value,
  onChange,
  label,
  name,
  format,
  size = 'medium',
  id,
  required = false,
  placeholder = 'DD-MM-YYYY',
  maxWidth = '100%',
  isStar = false,
  isStarFunction,
  starFilled = false,
  customHeight = undefined,
  isInPopup = false,
  error = false,
  helperText = '',
  ...props
}) => {
  const handleDateChange = (date) => {
    // Fix timezone issue - use dayjs format to prevent date shifting
    const serializedDate = date ? dayjs(date).format('YYYY-MM-DD') : null;
    onChange?.({ target: { name, value: serializedDate } });
  };

  const getInputHeight = (sz) =>
    sz === 'small' ? '36px' : sz === 'large' ? '44px' : customHeight !== undefined ? customHeight : '40px';

  
  const textFieldSx = {
    '& .MuiInputBase-root': {
      backgroundColor: palette.background.default,
      height: getInputHeight(size),
      border: `${error ? '1px solid red' : ''}`,
    },
    '& .MuiInputAdornment-root': {
      marginLeft: 0,
      marginRight: '18px !important',
    },
    '& .MuiOutlinedInput-input': {
      padding:
        size === 'small'
          ? '6px 14px'
          : size === 'large'
          ? '14px 20px'
          : '10px 16px',
    },
  };

  return (
    <div style={{ width: '100%', maxWidth }}>
      <CustomLabel label={label} size={size} id={id} required={required} />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          value={dayjs(value).isValid() ? dayjs(value) : null}
          onChange={handleDateChange}
          format={format || 'DD-MM-YYYY'}
          disablePortal={isInPopup}
          slots={{
            openPickerIcon: CalendarDays,
            textField: (params) => {
              // pull off the default calendar endAdornment
              const { InputProps, inputProps, ...tf } = params;
              const { endAdornment, ...otherEnd } = InputProps;

              return (
                <TextField
                  {...tf}
                  fullWidth
                  size={size}
                  placeholder={placeholder}
                  sx={textFieldSx}
                  InputProps={{
                    ...otherEnd,
                    endAdornment: (
                      <>
                        {isStar && <InputAdornment sx={{margin: 0}}>
                          {/* <IconButton onClick={isStarFunction} edge="end" size="small"> */}
                            <Star 
                              onClick={isStarFunction} 
                              size={16} 
                              fill={starFilled ? "gold" : "none"}
                              color={starFilled ? "gold" : "currentColor"}
                              style={{ cursor: 'pointer' }}
                            />
                          {/* </IconButton> */}
                        </InputAdornment>}
                        {endAdornment}
                      </>
                    ),
                  }}
                  inputProps={inputProps}
                />
              );
            },
          }}
          // Enhanced positioning to prevent UI flicker
          slotProps={{
            popper: {
              placement: 'bottom-start',
              strategy: isInPopup ? 'absolute' : 'fixed',
              modifiers: [
                {
                  name: 'preventOverflow',
                  options: {
                    boundary: isInPopup ? 'clippingParents' : 'viewport',
                    padding: 8,
                  },
                },
                {
                  name: 'flip',
                  options: {
                    fallbackPlacements: ['top-start', 'bottom-end', 'top-end'],
                  },
                },
                {
                  name: 'offset',
                  options: {
                    offset: [0, 4],
                  },
                },
                {
                  name: 'computeStyles',
                  options: {
                    gpuAcceleration: false,
                  },
                },
              ],
              sx: {
                zIndex: isInPopup ? 9999 : 1600,
                '& .MuiPaper-root': {
                  transition: 'none !important',
                  animation: 'none !important',
                },
              },
            },
            desktopPaper: {
              sx: {
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                transition: 'none !important',
              },
            },
          }}
          
          {...props}
        />
        <FormHelperText sx={{color: 'red'}}>{helperText}</FormHelperText>
      </LocalizationProvider>
    </div>
  );
};

CustomDatePicker.propTypes = {
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  format: PropTypes.string,
  disableAnimation: PropTypes.bool,
  inputLabelStyles: PropTypes.object,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  id: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  maxWidth: PropTypes.string,
  isStar: PropTypes.bool,
  isStarFunction: PropTypes.func,
  starFilled: PropTypes.bool,
  customHeight: PropTypes.string,
  isInPopup: PropTypes.bool,
  error: PropTypes.bool,
  helperText: PropTypes.string,
};

export default CustomDatePicker;
