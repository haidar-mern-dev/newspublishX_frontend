import { Box, TextField, InputAdornment } from '@mui/material';
import PropTypes from 'prop-types';
import CustomLabel from '../CustomLabel';

const CustomInput = ({
  label,
  id,
  variant = 'outlined',
  size = 'medium',
  color = 'primary',
  error = false,
  helperText = '',
  required = false,
  disabled = false,
  multiline = false,
  rows = 1,
  type = 'text',
  placeholder,
  startAdornment,
  endAdornment,
  ref,
  autoFocus = false,
  value,
  onChange,
  maxLength = 255,
  ...props
}) => {
  return (
    <Box style={{ width: '100%' }}>
      {label && (
        <CustomLabel
          label={label}
          id={id}
          required={required}
          size={size}
          disabled={disabled}
        />
      )}
      <TextField
        id={id}
        ref={ref}
        variant={variant}
        size={size}
        color={color}
        error={error}
        helperText={helperText}
        disabled={disabled}
        multiline={multiline}
        placeholder={placeholder}
        autoFocus={autoFocus}
        value={value}
        onChange={onChange}
        autoComplete="off"
        InputProps={{
          startAdornment: startAdornment ? (
            <InputAdornment
              position="start"
              sx={{ marginLeft: '16px', marginRight: '-8px' }}
            >
              {startAdornment}
            </InputAdornment>
          ) : null,
          endAdornment: endAdornment ? (
            <InputAdornment position="end" sx={{ marginRight: '8px' }}>
              {endAdornment}
            </InputAdornment>
          ) : null,
          autoComplete: 'off'
        }}
        inputProps={{
          maxLength: maxLength,
        }}
        rows={rows}
        type={type}
        fullWidth
        {...props}
      />
    </Box>
  );
};

CustomInput.propTypes = {
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  variant: PropTypes.oneOf(['outlined', 'filled', 'standard']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  color: PropTypes.oneOf([
    'primary',
    'secondary',
    'error',
    'info',
    'success',
    'warning',
  ]),
  error: PropTypes.bool,
  helperText: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  multiline: PropTypes.bool,
  rows: PropTypes.number,
  type: PropTypes.string,
  id: PropTypes.string,
  startAdornment: PropTypes.node,
  placeholder: PropTypes.string,
  ref: PropTypes.object,
  autoFocus: PropTypes.bool,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  endAdornment: PropTypes.node,
  maxLength: PropTypes.number,
};

export default CustomInput;
